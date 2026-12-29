ERIC MOSHEIM SITE
https://ericmosheim.com, hosted on GitHub Pages. Pushing to the main branch updates the live site.

The editor
  ericmosheim.com/admin changes text, photos, layouts, the home page, About, colors and fonts, and makes new projects.
  It needs a GitHub key once per browser (it explains how). It saves to data.js, img/ and fonts/.

What to edit by hand
  data.js      all words, dates, photo lists, layouts, exhibitions, colors and fonts. Keep it plain JSON after the
               first lines (double quotes, no trailing commas, no comments), or the editor can't open it.
  img/         photos
  render.js    page templates and the list of fonts
  site.css     type sizes and spacing
  site.js      hovers, transitions, the photo viewer, the light switch, the stools
  admin.*      the editor

Do not edit
  Any .html file, sizes.js, sitemap.xml or robots.txt. build.js writes them, and changes made there are lost.

How it works
  Every project has its own address (ericmosheim.com/ark is ark.html) with its text and photos already in the page,
  so Google, ChatGPT and link previews can read it. Clicking around the site doesn't reload anything.
  After each push, GitHub runs build.js and rewrites the pages to match (.github/workflows/build-pages.yml).
  To do it by hand: node build.js
  Visitors see new text from data.js right away, even before the pages are rebuilt.

Add a project by hand (the editor is easier)
  1. Put the photos in img/, named like the project: my-new-piece-1.jpg, my-new-piece-2.jpg
  2. In data.js, copy an existing project from { to } and paste it after another one, with a comma between them.
  3. Change the slug (this becomes the address), title, date ("2026-12" sets the order), season, specs, text and images.
     Leave out plan, card and hover, and it lays itself out.

Hide a project: add "hidden": true to it in data.js.
