
from pathlib import Path
import easyocr
import cv2
import numpy as np

DATASET_PATH = Path("data/raw/prescriptions")
OUTPUT_PATH = Path("data/results/detection")

OUTPUT_PATH.mkdir(parents=True, exist_ok=True)

print("Loading EasyOCR detector...")

reader = easyocr.Reader(['en'], gpu=False)

images = sorted(
    p for p in DATASET_PATH.rglob("*")
    if p.suffix.lower() in {".jpg", ".jpeg", ".png"}
)

print("Total images:", len(images))

for index, image_path in enumerate(images, start=1):

    print(f"\nProcessing {index}/{len(images)}: {image_path.name}")

    image = cv2.imread(str(image_path))

    if image is None:
        print("ERROR: Could not read image")
        continue

    horizontal_boxes, free_boxes = reader.detect(
        image,
        min_size=10,
        text_threshold=0.5,
        low_text=0.3,
        link_threshold=0.3
    )

    horizontal = horizontal_boxes[0] if horizontal_boxes else []
    free = free_boxes[0] if free_boxes else []

    total_boxes = len(horizontal) + len(free)

    print("Detected text regions:", total_boxes)

    # Draw horizontal boxes
    for box in horizontal:
        x_min, x_max, y_min, y_max = map(int, box)

        cv2.rectangle(
            image,
            (x_min, y_min),
            (x_max, y_max),
            (0, 255, 0),
            2
        )

    # Draw free-form boxes
    for box in free:
        points = np.array(box, dtype=np.int32).reshape((-1, 1, 2))

        cv2.polylines(
            image,
            [points],
            True,
            (0, 255, 0),
            2
        )

    # IMPORTANT: Save inside the image loop
    output_file = OUTPUT_PATH / f"{image_path.stem}_detected.jpg"

    saved = cv2.imwrite(str(output_file), image)

    if saved:
        print("Saved:", output_file.name)
    else:
        print("ERROR: Could not save:", output_file.name)

print("\n===== DETECTION TEST COMPLETED =====")
print("Output folder:", OUTPUT_PATH)
print("Saved image count:", len(list(OUTPUT_PATH.glob("*_detected.jpg"))))
