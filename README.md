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
js/reveal.js      scroll reveals: photos unveil, headings rise in, villa/timetable/month rows come in one by one; once each, off with reduced motion
js/booking.js     booking widget: dates, villa, guests, availability, extras, all-in price, request + confirmation
404.html          "page not found" page; GitHub Pages serves it for any missing address
favicon.svg       tab icon (a star: "tala" means star); apple-touch-icon.png is the 180px copy for phones
PRODUCT.md        who the site is for and what it must do
DESIGN.md         the design system ("The Slow Feature")
.impeccable/      design-system data used by the Impeccable skill
```

## Booking

The booking widget validates dates (a 2–14 night stay starting tomorrow or later) and shows the nightly rate × nights, plus a 10% service charge and 12% VAT. It shows how many villas of the chosen type are free for those nights. If one night is full, it says which night and suggests another villa type. Availability is a fixed mock pattern, busier on weekends and holidays. On the second step, guests can add a reef trip, a deck massage or a sunset dinner (prices include taxes), then send their names and email.

The chosen dates, villa and guests are kept in the address (`?in=2027-01-16&out=2027-01-20&villa=tide&guests=2`), so a refresh keeps them and a shared link opens the same quote. "Share these dates" opens the phone's share sheet, or copies the link on a computer.

After a request is sent, "Add these nights to your calendar" downloads an all-day event (an `.ics` file, which works with Google, Apple and Outlook calendars). It runs from arrival through the leaving day, with the reference, the total and the boat times.

The request form has a hidden spam trap (a "honeypot" field named `_gotcha`). People never see it, and keyboard users skip past it. A bot that fills it in sees the usual confirmation, but nothing is sent.

"When to come" shows each month's weather and how busy it gets (Quiet, Steady or Busy, matching the mock availability). "See dates" fills in the first open nights in that month, keeping the chosen villa and length of stay.

Booking needs JavaScript. With it turned off, the form is hidden and a short note in its place explains why.

## Settings (js/config.js)

- **formEndpoint**: paste a [Formspree](https://formspree.io) form endpoint (or any URL that accepts a JSON POST) to receive real requests by email. Left empty, the form is a demo and nothing is sent.
  The request's `email` field is the guest's address, so in Gmail, Reply goes straight to the guest. To also email the guest an automatic "we got your request" reply, turn on Formspree's **Auto Response** (form → Workflow → Actions → Add New). It needs Formspree's Professional plan or higher; the free plan doesn't include it.
- **messenger** / **viber**: your Facebook Page username and Viber number. Each fills in a "Rather ask first?" link near the bottom of the page. Left empty, the links stay hidden.

- **guestbook**: real guest quotes, with their permission. While it is empty, the "From the guestbook" section shows three examples, each marked "Example, not a real guest". Add one real entry and the examples disappear.

## Link previews

The page has Open Graph and Twitter tags, so a shared link shows a title, description and the lagoon photo in Messenger, Facebook, Viber and X. `og:url` points to the live site, https://hiimkylepogi.github.io/tala-cove/. If the site moves to another address, update that line in the `<head>`, and the `/tala-cove/` paths in `404.html`.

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
