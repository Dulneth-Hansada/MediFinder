
from pathlib import Path
from PIL import Image

DATASET_PATH = Path("data/raw/prescriptions")

extensions = {".jpg", ".jpeg", ".png"}

images = sorted(
    p for p in DATASET_PATH.rglob("*")
    if p.suffix.lower() in extensions
)

print("===== MEDIFINDER IMAGE PREVIEW =====")

for index, image_path in enumerate(images, start=1):

    with Image.open(image_path) as image:
        print(
            f"{index}. {image_path.name} | "
            f"Size: {image.size}"
        )

        image.show()

print("\nPreview completed.")
