# Al Naqwa Fragrances — النقوة

> **• THE PUREST • THE FINEST •**

A cinematic, mobile-first luxury e-commerce storefront for **Al Naqwa Fragrances** (Dhaka, Bangladesh), built as a lightweight static site ready for **GitHub Pages** with a built-in **Owner Studio** for managing products directly from a tablet or phone.

## Features

- **Brand Identity & Seamless Logo Integration**
  - Custom transparent gold calligraphy crest assets (`logo.png`, `logo-crest.png`, `favicon.png`) integrated into the 1.2s cinematic preloader, sticky glassmorphic navbar, hero centerpiece with warm ambient halo, subtle 4.5%–5% section watermarks, velvet empty-product cards, and centered footer.
  - Upload/swap the brand logo directly inside **Owner Studio → Brand & Logo**.
- **25%± Concentrated Extrait Positioning (Fully Editable)**
  - Animated two-table comparison (*Local Fragrances* vs *Why Al Naqwa*) placed right below the hero for immediate clarity.
  - Trust & Guarantee bar above the collection, plus the *Craft of Purity* editorial showcase highlighting 25%± extrait sprays, IPM-blended non-greasy attar oils, and 14-day small-batch maceration — all editable anytime.
  - *The Al Naqwa Privé Circle* loyalty banner: Buy 5, receive your 6th fragrance free — for life *(exclusively for pioneer customers)*.
- **Customizable Catalog, Social Proof & Owner Studio**
  - Starts cleanly blank so you can build your exact catalog without editing code.
  - **Hidden from regular customers** by default — open Owner Studio via the **Owner Studio** lock link in the footer or by visiting `?studio` (you can also toggle the top-bar button inside *Settings → Security*).
  - **Default PIN:** `1234` (changeable or toggleable in *Settings → Security*).
  - **Tap any dashed `Edit` box on the page** (or open *Settings → Page Text*) to change headings, trust bar items, concentration numbers (`25%±`, etc.), comparison tables, loyalty banner, or footer text.
  - Add, edit, and delete products with photo uploads directly from your tablet gallery (auto-compressed cleanly for `localStorage`), **multiple bottle sizes & prices**, **Best For moods**, **Longevity & Projection strength bars**, scent pyramid notes (Top / Heart / Base), and optional tags.
  - Manage **Verified Customer Reviews** (with star rating and optional bottle photo) and the **Luxury FAQ Accordion** directly inside **Owner Studio → Settings → Reviews & FAQ**.
- **Slide-Out Cart, Free Delivery Bar & Bangladesh COD Checkout**
  - Glassmorphic cart drawer keyed by `(product, size)` with quantity controls, **Free Delivery progress bar** (default `৳2,000` Inside Dhaka — customizable), and dynamic delivery zone pricing (**Inside Dhaka ৳60** / **Outside Dhaka ৳120**).
  - Floating **WhatsApp "Help Me Choose"** button (editable message & visibility toggle).
  - Validates 11-digit Bangladesh mobile numbers (`01XXXXXXXXX`).
  - **Confirm COD Order via WhatsApp**, **Copy Order & Open Messenger**, plus optional **Automatic Order Log** webhook (Google Sheets Apps Script or Formspree).
- **Rich Social Sharing Preview**
  - Custom `1200×630` Open Graph & Twitter card banner (`og-banner.png`) for crisp Facebook & WhatsApp link previews.

## Publishing Products to All Visitors (GitHub Pages)

Changes made in **Owner Studio** auto-save in your device's browser storage (`localStorage`). When you're ready to publish your catalog permanently for every visitor:

1. Open **Owner Studio → Settings & Backup → Backup & Publish**.
2. Tap **Copy Ready-to-Publish JSON**.
3. Replace the contents of `store-data.json` in this GitHub repository and commit.

*(Use **Export Store Data (JSON)** for private full backups, which also preserve your custom Owner PIN.)*

## Enabling GitHub Pages

1. Open this repository on GitHub → **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then click **Save**.
