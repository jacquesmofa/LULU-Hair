# Lulu's own booking app (Setmore, free)

Today every "Book" button opens Lulu's calendar on Mamba Salon's Setmore page, directly on the chosen style. To give Lulu Hair its own booking page (her name, her photos, Montréal and Brampton):

## 1. Create the account (Lulu, 10 minutes)
1. Go to **setmore.com** → **Sign up free** → use `lucresstientcheu0@gmail.com`.
2. Business name: **Lulu Hair**. Category: **Hair salon**. Time zone: **Eastern Time (Toronto)**.
3. **Settings → Business profile:** add the logo, the salon photo, the phone (438) 282-7441, the address(es).
4. **Services:** add each style with its time and price (copy them from the site's "Styles & prix" page). Turn on "Show price".
5. **Settings → Booking page:** choose a page name, e.g. `luluhair` → her booking page becomes `https://luluhair.setmore.com`.
6. If she works in both cities: **Settings → Locations** (Setmore calls them "Classes/Locations" on some plans) or simply two staff calendars "Lulu – Montréal" and "Lulu – Brampton".

## 2. Connect it to the website (studio, 5 minutes)
1. In the editor → **Salon details → booking**: set `url` to the new booking page.
2. For direct links per style: open each style on her new Setmore page, copy the code after `products=` in the "Book" link, and paste it in that style's `setmore` field (Styles & prices).
3. Save: the site republishes in about 2 minutes.

Prefer Acuity (like the reference "Slayed by Niqi" page)? It costs about US$20 a month; the site works the same way: put the Acuity link in `booking.url` and leave the `setmore` codes empty.
