# React portfolio

Use Node 22.12 or newer. Run `npm ci` and `npm run dev` in this folder.
Run `npm run build` for production and commit the generated docs folder with your changes to main for GitHub Pages.

- Edit src/profile.js for your name, location, email, social URLs and image filenames.
- Place your photos in public/photos and change the filenames in profile.js, including their extensions. The portraits also appear in the small circular frames. Keep the subject near the center.
- Edit src/locales/en.json and de.json for the English and German wording. English opens by default. The language switch remembers the choice in this browser.
- Add a project by copying a project object in profile.js. Use a unique id. An optional url opens the live project instead of the details dialog. Add the same id under projects in each language file with an array containing the teaser and detail paragraph. Set color on each project to style both its tab and folder. Folder tabs follow array order. The first project opens by default.
