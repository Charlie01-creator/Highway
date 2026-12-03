# Photo slots (authorised Highway photographs only)
Export as WebP (or AVIF), 75-80% quality. Hero and atmosphere about 2400 px wide and under ~300 KB; other photos under ~200 KB. Name files simply (`hero.webp`) and set the matching `src` in `assets/js/config.js`.
For responsive files add `srcset` and `sizes` to the same entry, e.g. `srcset: 'assets/img/hero-800.webp 800w, assets/img/hero-1600.webp 1600w', sizes: '100vw'`.
| Slot | Where | Shape |
|---|---|---|
| hero | Full-viewport hero (dark scrim added automatically) | 16:9 landscape |
| story | Our Story, large | 4:5 portrait |
| dish1 to dish4 | Signature dining, alternating | 16:11 and 5:6 |
| bar1, bar2 | The Bar (overlapping pair) | 4:5 portrait and 1:1 |
| live1 | Live music section (right half, full height) | 4:5 portrait or 1:1 |
| atmos | Full-width atmosphere section | 16:9 landscape |
| g1 to g8 | Gallery (asymmetric grid; g5 tall, g8 wide) | any, cropped to fit |
| exp1, exp2, exp3 | Experience | 4:5, 3:4, 1:1 |
| og.jpg | Social sharing image | 1200x630 (currently a typographic card) |
Only photos the restaurant owns or has authorised. AI-generated images must never be presented as photographs of Highway's food or premises.
