# Whiskers — website

A working front-end for the Whiskers pet-care idea: one place for live vet chat, an AI medical helper, a vet locator, a shop, first-aid guidance and an adoption corner.

No build step, no frameworks, no accounts. Open `index.html` and it runs.

## What is in here

```
index.html          all six tabs
assets/styles.css   the whole look; the five brand colours are at the top
assets/data.js      clinics, products, first-aid text, sample pets and posts
assets/app.js       tabs, search, filters, chat demo, booking, basket, saves
assets/logo.svg     the header logo (placeholder paw)
```

## Change the brand

The five colours live in one place: the `:root` block at the top of `assets/styles.css`.

```
--ink    #0A3323   deep green, text
--sage   #839958   buttons and accents
--cream  #F7F4D5   page background
--blush  #D3968C   highlights and alerts
--teal   #105666   links
```

To swap the logo, replace `assets/logo.svg` with your own file (keep the name), or change the `src` in the header and footer of `index.html`.

## Change the clinics

All clinics are in `CLINICS` in `assets/data.js`. Each entry has a name, area, address, phone, hours, tags, a source link and two flags (`open24`, `surgery`, `dental`). The filter chips count themselves from this list, so adding a clinic is one entry and nothing else.

Clinics were checked on 18 December 2026 against each clinic's own site or Google listing. Re-check the phone numbers and hours before you present, and update the date line at the bottom of the Vet Locator.

## Put it on GitHub Pages (free, permanent link)

1. On github.com, click **New repository**. Name it `whiskers`, keep it **Public**, create it.
2. On the empty repo page click **uploading an existing file**, drag in everything inside this folder (`index.html` plus the `assets` folder), and commit.
3. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
4. Wait about a minute. The link is `https://<your-username>.github.io/whiskers/`.

Every later change is the same: upload the changed file again, and the site updates.

## Notes for the demo

- Pets, products, posts and the chat replies are sample content, written to show how the product feels.
- The booking form and the waitlist save on the device only; nothing is sent anywhere.
- The clinics are real and each card links to its source. Hours and numbers change, so the site says to call first.
- First-aid text is general guidance, not veterinary advice, and the site says so.
