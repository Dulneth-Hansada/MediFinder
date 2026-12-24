
from pathlib import Path
import easyocr
import cv2
import numpy as np

DATASET_PATH = Path("data/raw/prescriptions")
OUTPUT_PATH = Path("data/results/crops")

OUTPUT_PATH.mkdir(parents=True, exist_ok=True)

print("Loading EasyOCR detector...")

reader = easyocr.Reader(['en'], gpu=False)

images = sorted(
    p for p in DATASET_PATH.rglob("*")
    if p.suffix.lower() in {".jpg", ".jpeg", ".png"}
)

total_crops = 0

for image_index, image_path in enumerate(images, start=1):

    print(f"\nProcessing {image_index}/{len(images)}: {image_path.name}")

    image = cv2.imread(str(image_path))

    if image is None:
        print("Could not read image.")
        continue

    height, width = image.shape[:2]

    horizontal_boxes, free_boxes = reader.detect(
        image,
        min_size=10,
        text_threshold=0.5,
        low_text=0.3,
        link_threshold=0.3
    )

    horizontal = horizontal_boxes[0] if horizontal_boxes else []
    free = free_boxes[0] if free_boxes else []

    boxes = []

    # Convert horizontal boxes
    for box in horizontal:
        x_min, x_max, y_min, y_max = map(int, box)
        boxes.append((x_min, y_min, x_max, y_max))

    # Convert free-form boxes
    for box in free:
        points = np.array(box, dtype=np.int32)
        x, y, w, h = cv2.boundingRect(points)
        boxes.append((x, y, x + w, y + h))

    image_output = OUTPUT_PATH / image_path.stem
    image_output.mkdir(parents=True, exist_ok=True)

    saved_count = 0

    for box_index, (x1, y1, x2, y2) in enumerate(boxes, start=1):

        # Add a small padding
        padding = 5

        x1 = max(0, x1 - padding)
        y1 = max(0, y1 - padding)
        x2 = min(width, x2 + padding)
        y2 = min(height, y2 + padding)

        crop = image[y1:y2, x1:x2]

        if crop.size == 0:
            continue

        output_file = image_output / f"crop_{box_index:03d}.jpg"

        if cv2.imwrite(str(output_file), crop):
            saved_count += 1

    total_crops += saved_count

    print("Crops saved:", saved_count)
    print("Folder:", image_output)

print("\n===== CROPPING COMPLETED =====")
print("Total crops saved:", total_crops)
print("Output folder:", OUTPUT_PATH)
