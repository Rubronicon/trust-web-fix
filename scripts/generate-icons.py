"""Regenerate app/icon.png and public/favicon.ico from public/logo.png."""
from PIL import Image

im = Image.open("public/logo.png").convert("RGBA")

for size, out_path in [(512, "app/icon.png"), (32, "public/favicon.ico")]:
    ratio = im.width / im.height
    new_w = int(size * 0.92)
    new_h = int(new_w / ratio)
    resized = im.resize((new_w, new_h), Image.LANCZOS)
    icon = Image.new("RGBA", (size, size), (255, 255, 255, 0))
    x = (size - new_w) // 2
    y = (size - new_h) // 2
    icon.paste(resized, (x, y), resized)
    icon.save(out_path)
    print(f"Created {out_path}")
