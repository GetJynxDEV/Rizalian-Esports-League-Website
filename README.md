# Rizalian Esports League Website

Static site (HTML, CSS, JS, no build step) ready for Vercel.

## Edit your content
Open `js/data.js`. Everything lives there:
- Google Form links (Join Us, Add to Cart, footer links, socials)
- Esports titles, teams and rosters
- Events, media, about text, shop products

Leave an image as "" to show a placeholder tile. Leave a link as "" and the button
shows a "link not set" message.

## Add images
- Teams background: replace `assets/backgrounds/teams.jpg`
- Other images: put them in the folders under `assets/` and write the path in data.js,
  for example `image: "assets/events/summer-cup.jpg"`

## Files
- index.html, teams.html, game.html, roster.html, events.html, media.html,
  join.html, about.html, shop.html, product.html
- css/style.css (colors and fonts at the top)
- js/data.js (your content), js/app.js (header, footer and page logic)

## Deploy on Vercel
1. Upload this folder to a GitHub repo.
2. In Vercel choose Add New, Project, import the repo.
3. Framework Preset: Other. Leave build and output settings empty. Deploy.
