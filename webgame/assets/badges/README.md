# Achievement artwork

- `fitness-stickers.png`: transparent atlas adapted from the user's `Glossy Fitness Achievement Sticker Sheet.png` using the built-in image generation editor. The calendar reads 3 and the distance plaque reads 42 KM to match the existing achievement rules.
- `gold-star-medal.png`: unchanged copy of the user's transparent `Glossy Gold Star Medal with Red Ribbons.png`, used for the seven-day streak and shelf heading.
- `webgame/js/achievements-home.js` selects each atlas region in an inline SVG. The original achievement codes, requirements and saved awards remain unchanged.

## Edit prompt

Edit the supplied sticker sheet into a production transparent PNG sprite atlas. Preserve exactly these nine original glossy cartoon achievement illustrations, their colors, thick dark brown outlines, and design. Remove ALL brown/black background and backdrop glow; genuinely transparent alpha background between and around each sticker, no checkerboard drawn. Arrange nine separate, nonoverlapping, fully visible stickers in a precise regular 3 by 3 grid. Each sticker centered within its own equal-sized cell with 8% transparent padding, none crosses a cell boundary. Prefer square canvas with square cells. Row1: shoes+heart; fiery calendar (change its printed number from 30 to exactly 3); checklist+target. Row2: runner; road+map pin+blue plaque (change plaque from 100 KM to exactly 42 KM); three friends. Row3: controller+sprout; trophy+laurel+ribbons; megaphone. Do not add labels, shadows outside stickers, new symbols, extra objects, or extra stickers. Preserve the provided artwork closely; this is background removal, grid alignment, and two text corrections.

Tool option: `transparent_background: true`.
