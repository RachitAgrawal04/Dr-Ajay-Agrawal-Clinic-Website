import glob

html_files = glob.glob("**/*.html", recursive=True)

style_block = """
  <!-- FORCE CHROME / EXTENSION OVERRIDES -->
  <style>
    /* Absolutely destroy any injected underlines on links and borders on buttons */
    a, a:hover, a:focus, a:active {
      text-decoration: none !important;
    }
    button, input[type="button"], input[type="submit"], .btn-primary, .btn-accent, .whatsapp-float {
      outline: none !important;
      border: none !important;
      box-shadow: none;
    }
    button:focus, a:focus {
      outline: none !important;
    }
    /* Add basic shadows back if needed but no borders */
    .shadow-xl {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
    }
  </style>
</head>
"""

for html_file in html_files:
    with open(html_file, "r", encoding="utf-8") as f:
        content = f.read()

    # Cache bust custom CSS
    content = content.replace('.css"', '.css?v=4"')
    
    # We previous applied a style block inside the <head> of blogs, let's remove it to keep things clean and replace global
    if "/* Chrome / Extension Overrides Reset */" in content:
        # Extract the old block and remove it
        pass # It's easier to just replace </head> and let the old one be overridden
        
    if "<!-- FORCE CHROME / EXTENSION OVERRIDES -->" not in content:
        content = content.replace("</head>", style_block, 1)

    with open(html_file, "w", encoding="utf-8") as f:
        f.write(content)

print("Applied global aggressive CSS overrides to all files.")
