# Tala Cove

Booking landing page for Tala Cove, a (fictional) twelve-villa cove resort on Isla Malinaw, Philippines. It's a static site with no build step: plain HTML, CSS and JavaScript.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python -m http.server 8000
```

## Structure

```
index.html        the page
css/style.css     all styles (design tokens are CSS variables at the top)
js/menu.js        the Menu button on phones
js/config.js      site settings: where requests are sent, Messenger and Viber links, guestbook entries
js/guestbook.js   swaps the labelled example quotes for real ones from config.js
js/booking.js     booking widget: dates, villa, guests, availability, extras, all-in price, request + confirmation
favicon.svg       tab icon (a star: "tala" means star); apple-touch-icon.png is the 180px copy for phones
PRODUCT.md        who the site is for and what it must do
DESIGN.md         the design system ("The Slow Feature")
.impeccable/      design-system data used by the Impeccable skill
```

## Booking

The booking widget validates dates (a 2–14 night stay starting tomorrow or later) and shows the nightly rate × nights, plus a 10% service charge and 12% VAT. It shows how many villas of the chosen type are free for those nights. If one night is full, it says which night and suggests another villa type. Availability is a fixed mock pattern, busier on weekends and holidays. On the second step, guests can add a reef trip, a deck massage or a sunset dinner (prices include taxes), then send their names and email.

The chosen dates, villa and guests are kept in the address (`?in=2027-01-16&out=2027-01-20&villa=tide&guests=2`), so a refresh keeps them and a shared link opens the same quote. "Share these dates" opens the phone's share sheet, or copies the link on a computer.

## Settings (js/config.js)

- **formEndpoint**: paste a [Formspree](https://formspree.io) form endpoint (or any URL that accepts a JSON POST) to receive real requests by email. Left empty, the form is a demo and nothing is sent.
- **messenger** / **viber**: your Facebook Page username and Viber number. Each fills in a "Rather ask first?" link near the bottom of the page. Left empty, the links stay hidden.

- **guestbook**: real guest quotes, with their permission. While it is empty, the "From the guestbook" section shows three examples, each marked "Example, not a real guest". Add one real entry and the examples disappear.

## Link previews

The page has Open Graph and Twitter tags, so a shared link shows a title, description and the lagoon photo in Messenger, Facebook, Viber and X. `og:url` points to the live site, https://hiimkylepogi.github.io/tala-cove/. If the site moves to another address, update that line in the `<head>`.

## Publish on GitHub Pages

1. Create an empty repository on GitHub (e.g. `tala-cove`).
2. Push this folder:
   ```bash
   git add .
   git commit -m "Initial Tala Cove site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/tala-cove.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. The site appears at `https://<your-username>.github.io/tala-cove/` within a minute or two.

## Credits

Photos from [Unsplash](https://unsplash.com) by Cris Tagupa, Jarno Colijn, Jerry Kavan and Bernd Dittrich, used under the Unsplash License. Villa rates, boat times and the cove plan are illustrative.
