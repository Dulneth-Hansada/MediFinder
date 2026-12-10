
from transformers import TrOCRProcessor, VisionEncoderDecoderModel
from PIL import Image, ImageEnhance, ImageFilter, ImageOps
import torch

MODEL_NAME = "microsoft/trocr-base-handwritten"

device = "cuda" if torch.cuda.is_available() else "cpu"

print("Loading TrOCR model...")
print("Device:", device)

processor = TrOCRProcessor.from_pretrained(MODEL_NAME)
model = VisionEncoderDecoderModel.from_pretrained(MODEL_NAME)

model.to(device)
model.eval()


def preprocess_images(image):
    """Create different image versions for testing."""

    images = {
        "Original": image,
        "Grayscale": ImageOps.grayscale(image).convert("RGB"),
        "Contrast Enhanced": ImageEnhance.Contrast(image).enhance(1.5),
        "Sharpened": image.filter(
            ImageFilter.UnsharpMask(radius=2, percent=150, threshold=3)
        )
    }

    return images


def recognize_handwriting(image):

    pixel_values = processor(
        images=image,
        return_tensors="pt"
    ).pixel_values.to(device)

    with torch.inference_mode():
        generated_ids = model.generate(
            pixel_values,
            max_new_tokens=64,
            num_beams=1
        )

    text = processor.batch_decode(
        generated_ids,
        skip_special_tokens=True
    )[0]

    return text


if __name__ == "__main__":

    image_path = "data/processed/test_line.jpg"

    try:
        original_image = Image.open(image_path).convert("RGB")

        test_images = preprocess_images(original_image)

        print("\n========== MEDIFINDER OCR TEST ==========")

        for name, image in test_images.items():

            result = recognize_handwriting(image)

            print(f"\nImage Version: {name}")
            print("Recognized Text:", result)

        print("\n========== TEST COMPLETED ==========")

    except FileNotFoundError:
        print("Error: Test image not found:", image_path)

    except Exception as e:
        print("Error:", e)
