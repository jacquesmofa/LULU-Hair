# PLACEHOLDERS: Lulu Hair

Nothing below is shown to visitors as "to be added": missing details are simply hidden.

## Needed from Lulu
- **Brampton address** (and whether it is by appointment): the site shows "Brampton (ON)" and sends visitors to WhatsApp for the address. Add it in `site.json > locations[brampton]` (address, mapUrl, mapEmbed).
- **Her own booking app** (Setmore free, under the Lulu Hair name): see `docs/BOOKING.md`. Until then every Book button opens her current Lulu calendar on Mamba Salon's Setmore page, style by style.
- **Wig, sew-in and event prices**: her booking page lists braids and twists only. "Wig install", "Wig revamp", "Sew-ins & hair extensions" and "Event & bridal styling" show "By quote" and lead to WhatsApp. Send names, times and prices to put them online.
- **Logo**: DONE (Dec 10). Her vector logo and handwritten slogan are in `brand/` (originals) and `public/brand/` (web copies: header wordmark, footer light version, slogan purple/gold). Favicon/app icons use the crowned profile. Share image = her salon wall (`brand/lulu-hair-backdrop-clean-*.jpg`).
- **Instagram / TikTok / Facebook** links (hidden until given). Her WhatsApp shows the handle @luluhairmontreal; confirm on which network.
- **Postal code**: her WhatsApp says H4A 1W4, Mamba's Setmore page says H4A 1W5, so the site shows the street address without a postal code.
- **Opening days**: WhatsApp says 8 a.m. to 8 p.m.; the site shows "8 h à 20 h" without days.
- **More photos of her work**: the gallery shows her 6 salon photos. Send more (one per style is ideal) to replace the stand-ins below.
- **Web3Forms key** (free, web3forms.com, with her email): until then the contact form opens the visitor's email app.

## From her booking page (read 9 Dec 2026), to keep in step
All 22 styles, times, prices and option prices in `src/content/services.json` come from her Setmore page (staff "Lulu" at Mamba Salon de Barbier). "6 or 8 stitch braids" is one booking at $100 (her note: 8 stitches $120). "Kinky Twists" appears twice on her page; it is listed once. Kids' braids: "price varies", listed from $100 as on her page.

## Written by the studio: Lulu to confirm
- Home, About and booking texts (no facts beyond: her name, her specialities, the two cities, her hours, her slogan).
- Hair-care tips page (general advice, marked as such).
- English and French versions of her style descriptions.

## Stand-in photos (Pexels, licence-free)
Large knotless 7190007 · medium knotless 18006319 · small knotless 35272483 · Fulani 33603048 · feed-ins 32426283 · wash & cornrows 33664383 · natural twists 30091514 · mini twists 34191088 · miracle knots 40319895 · faux locs 12530818 · men 41091531 · kids 14670843 · wigs 6923437, 6923450 · sew-in 36441633 · event 34384310.
- **Her own photos (Dec 10)**: 5 knotless photos from Lulu are in `public/media/lulu/knotless-*.webp` (hero, home intro, new "Notre signature" knotless section, Styles & prix knotless cards, gallery). Small knotless still uses her long-salon photo; Pexels stock remains on the other styles until she sends more.

## Dec 11 update (from Lulu's WhatsApp list and photos)
- **Prices**: knotless, Fulani (9 styles), boho (5), natural twists and men's cornrows now use the prices and times Lulu sent on WhatsApp (Dec 10). They replace the Mamba Setmore prices; if her Setmore page still shows old prices, she should update it there too.
- **New styles without their own Setmore entry** (small-medium knotless, 8 Fulani styles, small-medium boho): "Pick a time" opens her general Setmore calendar. Add each style in Setmore and put its id in `services.json > setmore`.
- **Fulani options**: her message is cut after "curl …"; only "middle back − $25" and "waist or butt length optional" are shown. Ask for the rest.
- **Knotless extensions**: CONFIRMED (Dec 11): Lulu supplies the extensions for + $30. Shown as "Extensions fournies par Lulu : + 30 $".
- **At-home service**: CONFIRMED (Dec 11): travel fee $20 in Montréal and Longueuil; nearby cities depend on the distance. Shown on the booking page and the locations cards.
- **Her portrait** (home intro, About) comes from her WhatsApp photo; Lulu approved using it (Dec 11). A sharper original would still be better.

## Dec 11 update 2
- **Longueuil salon added**: Salon Le Bon Sens, 1194, rue Joliette, Longueuil (QC) J4K 4W1 (address from Lulu). Bookings there go through WhatsApp, because her Setmore calendar is Mamba Salon's (Montréal). If she gets a calendar for Longueuil, set `calendar: true` for that location in site.json.
- Still to send: her Setmore prices updated, and a Setmore entry for each new style.

## Dec 11 update 3
- **Home intro video** (public/media/lulu/video/): Lulu's own 34 s phone video, stabilized, cut to a 16 s silent loop (mist, braid flip, settle), colour-graded. It came through WhatsApp at 720p, so it is a little soft on large screens. Her original file (sent as a *document* in WhatsApp, or by email/Drive, so it is not compressed) would make it sharper.
- **Lulu with a finished knotless set** (lulu-at-work.webp): her new photo, perspective straightened, her room replaced by the Lulu Hair salon wall (same backdrop as her other branded photos). Full-size copies in brand/originals/.

## Dec 12 update
- Prices, times and options now from Lulu's own list (WhatsApp + email, Dec 11): men's cornrows, natural twists, miracle knots, crochet faux locs, straight-back feed-ins, Marley twists.
- Her real photos replace the stock ones for: faux locs, miracle knots, feed-ins (11 photos, $100–$150 by design), men's cornrows, kids' braids. Men's twists and men's box braids with knots are in the gallery only (no price sent yet).
- Still to come from Lulu: twists, wash & cornrows, kids' styles and ponytail (prices and photos). Natural twists still uses a stock photo.
