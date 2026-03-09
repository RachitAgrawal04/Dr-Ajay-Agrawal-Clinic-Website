import glob

html_files = glob.glob("blog/**/*.html", recursive=True)

for html_file in html_files:
    with open(html_file, "r", encoding="utf-8") as f:
        content = f.read()

    if "<<<<<<< HEAD" in content:
        # We want to keep the <link rel="stylesheet" href="/assets/css/tailwind-all.css" />
        # AND the Chrome extension block
        
        parts = content.split("<<<<<<< HEAD\n")
        new_content = parts[0]
        
        for i in range(1, len(parts)):
            conflict_block = parts[i].split(">>>>>>> 45dc5f96a0d8a14540b9e0ce83c2454d9dfc9007\n")
            if len(conflict_block) == 2:
                # Resolve conflict
                middle_split = conflict_block[0].split("=======\n")
                
                head_lines = middle_split[0]
                theirs_lines = middle_split[1]
                
                # Filter out the old Chrome override block if it exists
                # Actually, theirs_lines contains the new Chrome override block!
                new_content += head_lines + theirs_lines + conflict_block[1]
            else:
                new_content += "<<<<<<< HEAD\n" + parts[i]
                
        with open(html_file, "w", encoding="utf-8") as f:
            f.write(new_content)
        print(f"Resolved conflict in {html_file}")

print("Done")
