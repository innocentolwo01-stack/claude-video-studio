# Graphics standard (every episode)

Approved by the user on 2026-11-19 ("both": premium code graphics + ChatGPT hero images). Applies to every reel.

## The look
- **Full brand colour field**: Stage themes `brand` (BRAND.brandBg + faint grid) and `accent` (BRAND.secondary) for the 1–2 chapter cuts. Never plain white with small accents for a brand episode.
- **A real-looking persistent hero object** — usually a phone (`PhoneFrame` from `kit/premium.jsx`) that changes screens: Instagram feed (`IGFeed`/`IGPost`), Ads Manager, carousel, lock screen with iOS-style push notifications, wallet. Split into two phones for comparisons.
- **Depth and finish**: `CameraPush` on every stretch, soft drop shadows, glass/gloss (`Shine`), 3D cards (`Card3D`), illustrated objects (`BankIllustration`, `CoinStream`, `GlossySlot`).
- **Stickers and stamps sit in front of the hero**; look-alike/background items sit behind it.
- **No emojis, no flat placeholder shapes** (plain triangles-and-rectangles, grey boxes with a word in them). If a thing needs showing, draw it properly or use an image.

## Images
- 3–5 **hero moments per episode** get ChatGPT images in one shared style (write `projects/<name>/IMAGE-PROMPTS.md`: STYLE block + one prompt per image, brand palette hexes, "no text, no logos, no real people").
- Until they arrive, use licensed photos (`scripts/fetch_photos.py`) or the user's existing collage images in the same slots (`HERO` map at the top of the project).
- Real brand logos only from real files (Simple Icons / official), never in AI images.

## Structure (Series A "If I ran their ads")
Slot-machine hook landing on the brand → one-line insight + their current ads → the angle → my ad built live (head-cursor types/publishes) → proof moments → comparison → chapter twist (accent colour) → positioning payoff → comment-keyword CTA (custom `guide` title) → follow outro. 35–55 s. Persistent plan stepper at the bottom.
