https://pegasus-kohl-omega.vercel.app

# Nike Pegasus 43 product page

A phone-first product page built with Next.js and deployed on Vercel from this repo.

![The page on a phone with size M 9.5 / W 11 selected](reports/size-selected.png)

## Sizes

- All 26 sizes show men's / women's labels, in the stock file's display order.
- Low stock sizes have a red box.
- Sold-out sizes are grey with a slash and can't be tapped.
- Stock comes from `data/pegasus-43.json`, a snapshot from 8 December 2026. It does not update by itself.

## Mobile Lighthouse

Run on the live URL on 29 December 2026 with a 375 x 812 screen, Slow 4G and a
4x CPU slowdown.

| Check | Result |
|---|---|
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 96 |
| SEO | 100 |
| Layout shift | 0 |

Full report: [HTML](reports/lighthouse-mobile.html) (download it to view) or [JSON](reports/lighthouse-mobile.json).

## Placeholders

The shoe pictures are drawings and the reviews are samples. Add to cart only
counts items on the page.

## Run it locally

```
npm install
npm run dev
```
