
from pathlib import Path
from PIL import Image
from collections import Counter

DATASET_PATH = Path("data/raw/prescriptions")

SUPPORTED_FORMATS = {".jpg", ".jpeg", ".png"}

image_count = 0
valid_count = 0
invalid_count = 0

formats = Counter()
dimensions = Counter()

print("\n===== MEDIFINDER DATASET INSPECTION =====")

if not DATASET_PATH.exists():
    print("Prescription folder not found!")
    raise SystemExit

for image_path in DATASET_PATH.rglob("*"):

    if image_path.suffix.lower() not in SUPPORTED_FORMATS:
        continue

    image_count += 1

    try:
        with Image.open(image_path) as image:
            image.verify()

        with Image.open(image_path) as image:
            valid_count += 1
            formats[image.format] += 1
            dimensions[image.size] += 1

    except Exception:
        invalid_count += 1

print("\nTotal Images:", image_count)
print("Valid Images:", valid_count)
print("Invalid Images:", invalid_count)

print("\nImage Formats:")
for image_format, count in formats.items():
    print(image_format, ":", count)

print("\nMost Common Image Dimensions:")
for size, count in dimensions.most_common(10):
    print(size, ":", count)

print("\n===== INSPECTION COMPLETED =====")
