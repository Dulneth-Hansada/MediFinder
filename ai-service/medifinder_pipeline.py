"""
MediFinder pilot OCR pipeline
EasyOCR/CRAFT detection -> line grouping -> padded crops -> TrOCR
-> medicine lexicon matching -> review candidates.

IMPORTANT:
- This is an experimental pipeline, not a clinically validated medicine reader.
- A lexicon match is only a suggestion. It is NEVER an automatically confirmed medicine.
- Every suggested medicine must be checked by the user/pharmacist before MediFinder search.
- The match_score is a string-similarity score, NOT OCR confidence or accuracy.
"""

import argparse
import csv
import re
import statistics
from pathlib import Path

import cv2
import numpy as np

MODEL_NAME = "microsoft/trocr-base-handwritten"
SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".tif", ".tiff", ".webp"}

# This is a fuzzy string-match threshold, not a probability.
MATCH_THRESHOLD = 85
MAX_ASPECT = 8.0
N_BEAMS = 5

PREFIX = re.compile(
    r"^\s*(tab|tabs|cap|caps|syr|syp|inj|susp|oint|cream|drop|drops)\b\.?\s*",
    re.IGNORECASE,
)


def detect_boxes(reader, image):
    """Return EasyOCR/CRAFT detected boxes as (x1, y1, x2, y2)."""
    horizontal, free = reader.detect(
        image,
        min_size=10,
        text_threshold=0.6,
        low_text=0.3,
        link_threshold=0.4,
        canvas_size=2560,
        mag_ratio=1.5,
        width_ths=1.0,
        add_margin=0.1,
    )

    boxes = []

    horizontal_boxes = horizontal[0] if horizontal and horizontal[0] else []
    for box in horizontal_boxes:
        x_min, x_max, y_min, y_max = box
        boxes.append(
            (int(x_min), int(y_min), int(x_max), int(y_max))
        )

    free_boxes = free[0] if free and free[0] else []
    for polygon in free_boxes:
        points = np.asarray(polygon)
        if points.size == 0:
            continue
        boxes.append(
            (
                int(points[:, 0].min()),
                int(points[:, 1].min()),
                int(points[:, 0].max()),
                int(points[:, 1].max()),
            )
        )

    # Remove invalid/zero-size boxes and duplicate boxes.
    cleaned = []
    seen = set()
    for x1, y1, x2, y2 in boxes:
        if x2 <= x1 or y2 <= y1:
            continue
        item = (x1, y1, x2, y2)
        if item not in seen:
            cleaned.append(item)
            seen.add(item)

    return cleaned


def group_lines(boxes):
    """
    Group boxes with vertically overlapping/nearby centres.
    This is a simple baseline; irregular prescription layouts may need tuning.
    """
    if not boxes:
        return []

    median_height = statistics.median(max(1, b[3] - b[1]) for b in boxes)
    ordered = sorted(boxes, key=lambda b: ((b[1] + b[3]) / 2, b[0]))
    lines = []

    for box in ordered:
        y_center = (box[1] + box[3]) / 2
        box_height = max(1, box[3] - box[1])
        best_line = None
        best_distance = None

        for line in lines:
            distance = abs(y_center - line["center"])
            tolerance = max(0.6 * median_height, 0.45 * box_height)
            if distance <= tolerance:
                if best_distance is None or distance < best_distance:
                    best_line = line
                    best_distance = distance

        if best_line is None:
            lines.append({"center": y_center, "boxes": [box]})
        else:
            best_line["boxes"].append(box)
            centers = [(b[1] + b[3]) / 2 for b in best_line["boxes"]]
            best_line["center"] = sum(centers) / len(centers)

    return [
        sorted(line["boxes"], key=lambda b: b[0])
        for line in sorted(lines, key=lambda item: item["center"])
    ]


def union(boxes):
    return (
        min(b[0] for b in boxes),
        min(b[1] for b in boxes),
        max(b[2] for b in boxes),
        max(b[3] for b in boxes),
    )


def split_segments(line_boxes):
    """Split exceptionally wide line groups while keeping nearby words together."""
    segments = []
    current = []

    for box in line_boxes:
        candidate = union(current + [box])
        width = candidate[2] - candidate[0]
        height = max(1, candidate[3] - candidate[1])
        aspect = width / height

        if current and aspect > MAX_ASPECT:
            segments.append(union(current))
            current = [box]
        else:
            current.append(box)

    if current:
        segments.append(union(current))

    return segments


def prepare_crop(image, box, use_clahe=True):
    """Add context padding, upscale small crops and gently improve contrast."""
    image_height, image_width = image.shape[:2]
    x1, y1, x2, y2 = box

    width = max(1, x2 - x1)
    height = max(1, y2 - y1)
    pad_x = max(8, int(0.18 * width))
    pad_y = max(8, int(0.35 * height))

    x1 = max(0, x1 - pad_x)
    y1 = max(0, y1 - pad_y)
    x2 = min(image_width, x2 + pad_x)
    y2 = min(image_height, y2 + pad_y)

    crop = image[y1:y2, x1:x2]
    if crop.size == 0:
        return None

    if crop.shape[0] < 64:
        scale = 64 / crop.shape[0]
        crop = cv2.resize(
            crop, None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC
        )

    if use_clahe:
        gray = cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY)
        gray = cv2.createCLAHE(
            clipLimit=2.0, tileGridSize=(8, 8)
        ).apply(gray)
        crop = cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)

    return cv2.copyMakeBorder(
        crop, 12, 12, 12, 12, cv2.BORDER_CONSTANT, value=(255, 255, 255)
    )


def load_lexicon(path):
    names = []
    with open(path, "r", encoding="utf-8-sig") as file:
        for line in file:
            name = line.strip().lower()
            if name and not name.startswith("#"):
                names.append(name)

    # Keep unique entries while preserving the original order.
    return list(dict.fromkeys(names))


def normalize_text(text):
    text = PREFIX.sub("", text.lower())
    # Remove common dose/strength suffixes and text after the first number.
    text = re.sub(r"\b\d+(?:\.\d+)?\s*(mg|mcg|g|ml|iu|%)?\b.*$", "", text)
    text = re.sub(r"[^a-z\s]", " ", text)
    return " ".join(text.split())


def trocr_candidates(processor, model, crop_bgr, device):
    """Return unique TrOCR beam candidates. Beam scores are deliberately not treated as probabilities."""
    import torch
    from PIL import Image

    rgb = cv2.cvtColor(crop_bgr, cv2.COLOR_BGR2RGB)
    pil_image = Image.fromarray(rgb)
    pixel_values = processor(
        images=pil_image, return_tensors="pt"
    ).pixel_values.to(device)

    with torch.no_grad():
        output = model.generate(
            pixel_values,
            num_beams=N_BEAMS,
            num_return_sequences=N_BEAMS,
            max_new_tokens=48,
            early_stopping=True,
            return_dict_in_generate=True,
            output_scores=True,
        )

    decoded = processor.batch_decode(
        output.sequences, skip_special_tokens=True
    )

    unique = []
    seen = set()
    for text in decoded:
        cleaned = " ".join(text.split()).strip()
        key = cleaned.lower()
        if cleaned and key not in seen:
            unique.append(cleaned)
            seen.add(key)

    return unique


def match_lexicon(candidates, lexicon):
    """Return the best lexicon suggestions using RapidFuzz string similarity."""
    from rapidfuzz import fuzz, process

    best_by_name = {}

    for candidate in candidates:
        query = normalize_text(candidate)
        # Avoid matching tiny/noisy OCR fragments to an arbitrary medicine.
        if len(query.replace(" ", "")) < 4:
            continue

        matches = process.extract(
            query, lexicon, scorer=fuzz.WRatio, limit=3
        )
        for medicine_name, score, _ in matches:
            if (
                medicine_name not in best_by_name
                or score > best_by_name[medicine_name][0]
            ):
                best_by_name[medicine_name] = (float(score), candidate)

    ranked = sorted(
        best_by_name.items(),
        key=lambda item: item[1][0],
        reverse=True,
    )
    return ranked[:3]


def process_prescription(
    image_path, reader, processor, model, lexicon, output_dir, threshold,
    use_clahe, device
):
    image = cv2.imread(str(image_path))
    if image is None:
        print(f"SKIP: Could not read {image_path.name}")
        return []

    annotated = image.copy()
    lines = group_lines(detect_boxes(reader, image))
    rows = []

    for line_index, line in enumerate(lines):
        for segment_index, box in enumerate(split_segments(line)):
            crop = prepare_crop(image, box, use_clahe=use_clahe)
            if crop is None:
                continue

            crop_name = (
                f"{image_path.stem}_L{line_index:02d}_S{segment_index:02d}.png"
            )
            crop_path = output_dir / "crops" / crop_name
            cv2.imwrite(str(crop_path), crop)

            candidates = trocr_candidates(
                processor, model, crop, device
            )
            ranked = match_lexicon(candidates, lexicon)

            if ranked:
                suggested_name = ranked[0][0]
                match_score = ranked[0][1][0]
            else:
                suggested_name = ""
                match_score = 0.0

            # A high lexical similarity is only a candidate, never a confirmation.
            review_status = (
                "REVIEW_CANDIDATE"
                if match_score >= threshold
                else "VERIFY"
            )

            if review_status == "REVIEW_CANDIDATE":
                box_color = (0, 180, 220)  # yellow/orange: needs human review
            else:
                box_color = (0, 0, 255)  # red: uncertain

            x1, y1, x2, y2 = box
            cv2.rectangle(annotated, (x1, y1), (x2, y2), box_color, 2)
            label = suggested_name if suggested_name else "No match"
            cv2.putText(
                annotated,
                f"{label} {match_score:.0f}",
                (x1, max(18, y1 - 5)),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.45,
                box_color,
                1,
                cv2.LINE_AA,
            )

            match_names = [item[0] for item in ranked]
            match_names += [""] * (3 - len(match_names))
            top1 = candidates[0] if candidates else ""

            rows.append(
                [
                    image_path.name,
                    f"L{line_index:02d}_S{segment_index:02d}",
                    crop_name,
                    top1,
                    match_names[0],
                    match_names[1],
                    match_names[2],
                    round(match_score, 1),
                    review_status,
                    "",  # Fill with manually verified ground-truth text for evaluation.
                ]
            )

            print(
                f"{image_path.name} {line_index:02d}/{segment_index:02d}: "
                f"OCR='{top1}' | suggestion='{suggested_name}' | "
                f"match_score={match_score:.1f} | {review_status}"
            )

    cv2.imwrite(
        str(output_dir / "annotated" / image_path.name), annotated
    )
    return rows


def main():
    parser = argparse.ArgumentParser(
        description="MediFinder EasyOCR + TrOCR pilot pipeline"
    )
    parser.add_argument(
        "--images",
        default="data/raw/prescriptions",
        help="Folder containing full prescription images",
    )
    parser.add_argument(
        "--lexicon",
        default="medicines.txt",
        help="Medicine names, one per line",
    )
    parser.add_argument(
        "--out",
        default="data/results/pilot_v2",
        help="Output folder; existing pilot results are not overwritten",
    )
    parser.add_argument(
        "--threshold",
        type=float,
        default=MATCH_THRESHOLD,
        help="Minimum fuzzy string-match score (0-100); not a probability",
    )
    parser.add_argument(
        "--no-clahe",
        action="store_true",
        help="Disable CLAHE contrast enhancement",
    )
    args = parser.parse_args()

    image_dir = Path(args.images)
    lexicon_path = Path(args.lexicon)
    output_dir = Path(args.out)

    if not image_dir.is_dir():
        raise SystemExit(f"Image folder not found: {image_dir.resolve()}")
    if not lexicon_path.is_file():
        raise SystemExit(f"Medicine list not found: {lexicon_path.resolve()}")
    if not 0 <= args.threshold <= 100:
        raise SystemExit("--threshold must be between 0 and 100")

    lexicon = load_lexicon(lexicon_path)
    if not lexicon:
        raise SystemExit("Medicine list is empty.")

    image_paths = sorted(
        path for path in image_dir.iterdir()
        if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS
    )
    if not image_paths:
        raise SystemExit(f"No supported images found in {image_dir.resolve()}")

    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / "crops").mkdir(exist_ok=True)
    (output_dir / "annotated").mkdir(exist_ok=True)

    print(f"Found {len(image_paths)} prescription images.")
    print(f"Loaded {len(lexicon)} medicine names.")
    print("Loading EasyOCR and TrOCR models...")

    import easyocr
    import torch
    from transformers import TrOCRProcessor, VisionEncoderDecoderModel

    # Keep the current CPU setup; do not require CUDA.
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    reader = easyocr.Reader(["en"], gpu=(device.type == "cuda"))
    processor = TrOCRProcessor.from_pretrained(MODEL_NAME)
    model = VisionEncoderDecoderModel.from_pretrained(MODEL_NAME)
    model.to(device)
    model.eval()

    all_rows = []
    for image_path in image_paths:
        all_rows.extend(
            process_prescription(
                image_path=image_path,
                reader=reader,
                processor=processor,
                model=model,
                lexicon=lexicon,
                output_dir=output_dir,
                threshold=args.threshold,
                use_clahe=not args.no_clahe,
                device=device,
            )
        )

    csv_path = output_dir / "results.csv"
    with open(csv_path, "w", newline="", encoding="utf-8-sig") as csv_file:
        writer = csv.writer(csv_file)
        writer.writerow(
            [
                "image",
                "crop_id",
                "crop_file",
                "trocr_top1",
                "suggestion_1",
                "suggestion_2",
                "suggestion_3",
                "match_score",
                "review_status",
                "true_text",
            ]
        )
        writer.writerows(all_rows)

    print("\nPipeline finished.")
    print(f"Processed images: {len(image_paths)}")
    print(f"Generated crops: {len(all_rows)}")
    print(f"CSV results: {csv_path.resolve()}")
    print("IMPORTANT: Suggestions are not confirmed medicines. Review them manually.")


if __name__ == "__main__":
    main()
