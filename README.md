# Musadi Office Space & Scaffolding Hire website

Static website (HTML, CSS, JavaScript) for https://www.musadiofficespace.co.za. No build step.

## Pages
`index.html` (Home), `about.html`, `services.html`, `projects.html`, `contact.html`, `quote.html`.
Each page has its own title, description and canonical address so Google can index them separately.

## Other files
- `css/style.css`: styles and colours (variables at the top)
- `js/main.js`: menu, forms, gallery. Settings at the top: WhatsApp number, email, Google Business Profile link, social links.
- `images/`: photos and logo
- `sitemap.xml`, `robots.txt`: for search engines

## Preview locally
Open `index.html` in a browser, or in VS Code use Live Server (right-click `index.html`, Open with Live Server).

## Publish
Push to the `main` branch on GitHub. Vercel deploys automatically.

## Editing
- Phone and address: search for `074 335 9570` and `Ghent` in the `.html` files and `js/main.js`
- Services: edit the cards in `services.html` and `index.html`
- Forms send a prefilled WhatsApp or email message (no server).
