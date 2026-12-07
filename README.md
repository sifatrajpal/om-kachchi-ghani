# Om Kachchi Ghani – website

A static landing page (HTML + CSS + a little JavaScript) served by a Cloudflare Worker using Workers Static Assets. No build step.

```
public/          the website (index.html, img/, favicon.svg)
wrangler.jsonc   Cloudflare Worker config
package.json     wrangler scripts
```

## Deploy (first time)

1. Install Node.js 18 or newer.
2. In this folder run:
   ```
   npm install
   npx wrangler login      # opens Cloudflare in your browser to sign in
   npm run deploy
   ```
3. Wrangler prints your live link, like `https://om-kachchi-ghani.<your-subdomain>.workers.dev`.

To preview on your computer first: `npm run dev`, then open http://localhost:8787

## Updating prices

All prices are in `public/index.html`:
- Product cards: the `data-l`, `data-kg` and `data-tin` numbers on each `.price` line (and the ₹ text next to them).
- Price list table: the `<td class="num">` cells in the `#pricing` section.

Save, then run `npm run deploy` again.

## Custom domain

Cloudflare dashboard → Workers & Pages → om-kachchi-ghani → Settings → Domains & Routes → Add custom domain.
