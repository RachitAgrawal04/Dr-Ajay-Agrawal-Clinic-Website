import os
from PIL import Image
import glob

# Convert all PNG images in assets/img to WEBP
img_dir = "assets/img"
png_files = glob.glob(f"{img_dir}/**/*.png", recursive=True)

for png_file in png_files:
    print(f"Converting {png_file}...")
    try:
        img = Image.open(png_file)
        # WebP supports alpha.
        webp_file = png_file.rsplit(".", 1)[0] + ".webp"
        img.save(webp_file, "webp", optimize=True, quality=80)
        os.remove(png_file)
        print(f"Saved {webp_file} and removed original.")
    except Exception as e:
        print(f"Error converting {png_file}: {e}")

# Replace all .png references in HTML
html_files = glob.glob("**/*.html", recursive=True)
for html_file in html_files:
    with open(html_file, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Replace strings
    content = content.replace('.png"', '.webp"')
    content = content.replace('.png ', '.webp ')
    content = content.replace('.png<', '.webp<')
    
    # Replace type="image/png"
    content = content.replace('type="image/png"', 'type="image/webp"')
    
    with open(html_file, "w", encoding="utf-8") as f:
        f.write(content)

print("Done converting images and updating HTML files.")
