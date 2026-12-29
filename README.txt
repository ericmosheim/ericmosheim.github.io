ERIC MOSHEIM SITE
https://ericmosheim.com, hosted on GitHub Pages. Pushing to the main branch updates the live site.

What to edit
  data.js      all project text, dates, materials, photo lists, email and Instagram
  img/         all photos
  render.js    page layouts: which photo goes where, the About page and exhibitions list
  site.css     type, color, spacing
  site.js      hovers, transitions, the photo viewer, the light switch, the stools

Do not edit
  Any .html file, sizes.js, sitemap.xml or robots.txt. build.js writes them, and changes made there are lost.

How it works
  Every project has its own address (ericmosheim.com/ark is ark.html) with its text and photos already in the page,
  so Google, ChatGPT and link previews can read it. Clicking around the site doesn't reload anything.
  After each push, GitHub runs build.js and rewrites the pages to match (.github/workflows/build-pages.yml).
  To do it by hand: node build.js
  Visitors see new text from data.js right away, even before the pages are rebuilt.

Add a project
  1. Put the photos in img/, named like the project: my-new-piece-1.jpg, my-new-piece-2.jpg
  2. In data.js, copy an existing project from { to } and paste it after another one, with a comma between them.
  3. Change the slug (this becomes the address), title, section, date ("2026-12" sets the order, newest first),
     season, specs, text and photo names.
  It gets a simple layout by itself. To compose the photos by hand, add it to PLAN (and HOME) in render.js.

Hide a project: add "hidden": true to it in data.js. Its page is removed.
