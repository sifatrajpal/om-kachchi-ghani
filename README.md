# Om Kachchi Ghani – website

A static landing page (HTML + CSS + a little JavaScript) served by a Cloudflare Worker using Workers Static Assets. No build step.

```
public/          the website (pages, CSS, JavaScript, images, and videos)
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

## Pages

- `index.html` – landing page (products, videos, price list, visit)
- `how-we-make-it.html` – detailed step-by-step process page with videos

## Videos

Compressed clips live in `public/videos/` (MP4 + a .jpg poster frame each):

| File | Shows | Original file |
|---|---|---|
| press.mp4 | Oil flowing from the press into the strainer | WhatsApp Video 17.23.24.mp4 |
| ghani-seeds.mp4 | Wooden pestle crushing seed paste | 17.23.24 (2).mp4 |
| ghani-wood.mp4 | Mustard seed in the wooden ghani | video 1 .mp4 |
| strainer.mp4 | Oil running through the strainer | 17.23.25.mp4 |
| owner-press.mp4 | Owner explaining at the press | 20.40.02 (1).mp4 |
| almonds.mp4 | Almonds going into the expeller | 20.40.03 (1).mp4 |
| shop-tour.mp4 | Walk through the shop | 20.40.02.mp4 |

To swap a clip, replace the .mp4 (and its .jpg) with the same name. Each file must stay under 25 MB (Cloudflare's per-file limit).

## Updating prices

All prices are in `public/index.html`:
- Product cards: the `data-l`, `data-kg` and `data-tin` numbers on each `.price` line (and the ₹ text next to them).
- Price list table: the `<td class="num">` cells in the `#pricing` section.

Save, then run `npm run deploy` again.

## Custom domain

Cloudflare dashboard → Workers & Pages → om-kachchi-ghani → Settings → Domains & Routes → Add custom domain.
