
from pathlib import Path
from PIL import Image
from transformers import TrOCRProcessor, VisionEncoderDecoderModel
import torch

DATASET_PATH = Path("data/raw/prescriptions")
OUTPUT_PATH = Path("data/results")
OUTPUT_PATH.mkdir(parents=True, exist_ok=True)

MODEL_NAME = "microsoft/trocr-base-handwritten"

device = "cuda" if torch.cuda.is_available() else "cpu"

print("Loading TrOCR...")
print("Device:", device)

processor = TrOCRProcessor.from_pretrained(MODEL_NAME)
model = VisionEncoderDecoderModel.from_pretrained(MODEL_NAME)
model.to(device)
model.eval()

extensions = {".jpg", ".jpeg", ".png"}

images = sorted(
    p for p in DATASET_PATH.rglob("*")
    if p.suffix.lower() in extensions
)

results = []

for index, image_path in enumerate(images, start=1):

    print(f"\nProcessing {index}/{len(images)}: {image_path.name}")

    try:
        with Image.open(image_path) as image:
            image = image.convert("RGB")

            pixel_values = processor(
                images=image,
                return_tensors="pt"
            ).pixel_values.to(device)

        with torch.inference_mode():
            generated_ids = model.generate(
                pixel_values,
                max_new_tokens=128,
                num_beams=1
            )

        text = processor.batch_decode(
            generated_ids,
            skip_special_tokens=True
        )[0]

        print("Recognized Text:", text)

        results.append(
            f"IMAGE: {image_path.name}\n"
            f"RESULT: {text}\n"
            + "-" * 50
        )

    except Exception as error:
        print("Error:", error)

        results.append(
            f"IMAGE: {image_path.name}\nERROR: {error}"
        )

result_file = OUTPUT_PATH / "baseline_results.txt"

result_file.write_text(
    "\n\n".join(results),
    encoding="utf-8"
)

print("\n===== TEST COMPLETED =====")
print("Results saved to:", result_file)
