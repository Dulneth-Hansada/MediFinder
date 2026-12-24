from pathlib import Path
import csv

CROPS_DIR = Path("data/manual_crops")
OUT_CSV = Path("data/labels.csv")

exts = {".jpg", ".jpeg", ".png"}
crops = sorted(p for p in CROPS_DIR.iterdir() if p.is_file() and p.suffix.lower() in exts)

OUT_CSV.parent.mkdir(parents=True, exist_ok=True)

with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["image_path", "text", "split"])
    for idx, p in enumerate(crops):
        split = "train" if idx % 5 != 0 else "test"
        writer.writerow([p.as_posix(), "", split])

print(f"Done! Found {len(crops)} crops -> saved to {OUT_CSV}")