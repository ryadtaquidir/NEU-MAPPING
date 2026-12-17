# NEU Maps

## Publish to the existing GitHub Pages site

1. Extract the ZIP. Keep a backup of your current branch.
2. Open ryadtaquidir/NEU-Maps-Frontend on GitHub and select the branch used for Pages. If your site publishes from the root of main, use main.
3. Choose Add file → Upload files. Drag all extracted files and folders together into the publishing directory. Keep index.html at the same level as assets, maps and pdr-demo. Do not upload the ZIP or a wrapping folder.
4. Commit the changes. Once the Pages deployment finishes, open https://ryadtaquidir.github.io/NEU-Maps-Frontend/ and refresh. No build step or API key is required.

## Local preview

Open a terminal in the extracted folder and run `py -m http.server 8000` on Windows with Python installed, or `python3 -m http.server 8000`. Open http://localhost:8000/ in a browser. Double-clicking an HTML file can block SVG interaction. Phone motion tests require HTTPS and permission on compatible devices.

## Checks and maintenance

- Search ES-1-D03 and use View on map. Check the yellow highlight on the first floor.
- Test egitim-sarayi.html?checkpoint=G-QR01 for the main entrance. The checkpoint position is approximate. Test routes and sensors on site before relying on them. Never use pilot routes for emergencies.
- The 99 entries cover only Eğitim Sarayı. If changing the directory, keep roomsByFloor in egitim-sarayi.html and rooms.js in sync, including the pdr-demo copies. The separate navigation.html sensor test is for Classroom 101.
- Shared design and search code live in assets. The burgundy accent is #8B1035. The generated illustration is decorative. Plus Jakarta Sans is bundled with its OFL license. The custom pin is a project icon.
