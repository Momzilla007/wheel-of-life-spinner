# Nechako White Sturgeon — Wheel of Life

This folder contains a standalone, responsive HTML/CSS/JavaScript version of the
Wheel of Life for installation on the organization's website and embedding in
ThingLink.

## Files

- `index.html` — page structure, visitor instructions and controls
- `style.css` — layout, wheel presentation, fixed pointer and responsive styling
- `script.js` — random segment selection and spin animation
- `assets/sturgeon-wheel.webp` — high-resolution rendering of the supplied PDF artwork
- `original-wheel-source.pdf` — supplied original one-page PDF source artwork

## How it works

The supplied artwork has 51 equally spaced radial segments. Each spin selects
one of the 51 segments independently and uniformly using the browser's Web
Crypto random number generator (with a `Math.random()` fallback). The wheel
then rotates beneath a fixed pointer and stops with the selected segment
centred under the pointer. A segment may be selected again on a later spin.

The result is read directly from the array in the js that correlates to the
segment selected by the wheel spin. 

## Install on the organization's website

1. Upload the complete `sturgeon_wheel_project` folder to the website.
2. Keep the folder structure intact, including the `assets` directory.
3. Open `index.html` from the installed location and test it on desktop and
   mobile.
4. Give the resulting HTTPS page URL to the ThingLink editor.
5. In ThingLink, add an Embed tag and use the published page URL. The website
   administrator may need to allow the page to be embedded by ThingLink
   (for example, check the site's Content-Security-Policy `frame-ancestors`
   and any `X-Frame-Options` settings).

No server-side code, database, account, external JavaScript library or paid
service is required. The page can be hosted as static website files.

## Important notes for the website administrator

- Serve the page over HTTPS.
- Do not rename or move the asset unless the path in `index.html` is updated.
- The pointer is fixed at 12 o'clock; the artwork rotates below it.
- All 51 segments are treated as equally likely because the artwork's radial
  segments are equally spaced.
- Test the embedded page in the published ThingLink tour, not only in the
  ThingLink editor preview. Some website security settings can block iframe
  embedding and may need to be adjusted by the website administrator.

## Artwork and content

The wheel image was rendered from the one-page PDF supplied for this project
by Michelle Roberge. The source PDF is included in this folder. 
The printed artwork itself is not edited; the game instructions on the webpage
are separate from the original wheel artwork.

# wheel-of-life-spinner
