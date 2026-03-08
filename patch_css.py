import os
import glob

html_files = glob.glob("blog/**/*.html", recursive=True)

style_block = """
  <style>
    /* Chrome / Extension Overrides Reset */
    button, input[type="button"], input[type="submit"], .btn-primary, .btn-accent {
      outline: none !important;
      border-width: 0 !important;
      border-color: transparent !important;
    }
    a:not(.hover\\:underline) {
      text-decoration: none !important;
    }
  </style>
</head>
"""

for html_file in html_files:
    if "index.html" in html_file:
        continue # Already did this one
        
    with open(html_file, "r", encoding="utf-8") as f:
        content = f.read()

    if "Extension Overrides Reset" not in content:
        content = content.replace("</head>", style_block, 1)
        with open(html_file, "w", encoding="utf-8") as f:
            f.write(content)

print("Applied CSS overrides to all blog files.")
