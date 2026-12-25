# NOIR Café

A fictional café website for the Web Workshop front-end project. The idea is to show sample coffee and desserts, explore the café atmosphere and demonstrate a table reservation form. The visual identity uses black, charcoal gray and muted gold, with naturally colored café imagery.

## Pages
- index.html — home page, café introduction and links to the menu and reservation.
- about.html — café concept and atmosphere.
- menu.html — sample drinks, desserts and fictional prices in EGP.
- gallery.html — café imagery with enlarged photo viewing.
- reservation.html — demonstration reservation with JavaScript validation.

## Technologies and structure
HTML5 creates the five separate pages, CSS uses Flexbox and Grid and media queries, and vanilla JavaScript controls interaction. No frameworks, templates, databases or backend services. All images are original AI-generated mockup illustrations saved as compressed WebP files.

- css/style.css — shared design and responsive styling.
- js/script.js — shared JavaScript interactions.
- images/ — local WebP assets.
- README.md — project documentation.

## Run locally
Extract the ZIP and open index.html in Chrome, Edge, Firefox or another modern browser. Keep all files and folders together.

## JavaScript features
1. Mobile navigation: opens and closes the links using a CSS class.
2. Light/dark theme: changes the body class and remembers the choice with localStorage.
3. Menu filters: selects matching cards using data-filter and data-category.
4. Photo gallery: opens the selected image in a dialog and supports closing it.
5. Reservation form: checks required fields, email format, date and selection before showing errors or success.

The reservation is only a front-end demo. No personal data is saved or sent, no booking is made, and there are no real prices, opening hours or physical location.

## Test checklist
- Open all five pages through the navigation.
- Check at mobile (375px), tablet (768px) and desktop (1280px).
- Open/close the mobile menu and change the theme.
- Choose each category filter and return to All.
- Click a gallery photo and close it.
- Submit the reservation empty, with an invalid email or past date, and with valid sample values. Check the inline errors and success message.

## GitHub Pages (after approval)
1. Create a public GitHub repository called noir-cafe.
2. Upload the contents of the project folder directly to the repository root. index.html should be at the root, not inside another folder.
3. Commit the files with a clear message (for example: Add NOIR Cafe project).
4. In Settings > Pages, choose Deploy from a branch, main and / (root), then Save.
5. Open the provided site URL and check the live pages.
6. Submit the live site URL and public repository URL to the LMS.

The project has not been published. All code is available for review and practice before submission.
