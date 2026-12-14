# Izanagi Mobile Wholesale

A responsive wholesale smartphone and accessories storefront built with plain HTML, CSS and JavaScript. No build step or package installation is required.

## Run locally
Open index.html in a browser, or serve the folder with any static web server.

## Publish
The project is static-site ready and can be hosted on GitHub Pages, Netlify, Vercel or another static host.

## Before going live
1. Replace the sample products, images, prices, minimum order quantities and descriptions in app.js.
2. Confirm stock, product condition, warranty, delivery and payment terms before advertising availability.
3. Set STORE_CONFIG.whatsappNumber in app.js to the business WhatsApp number in international digits-only format, for example 2348012345678. Submitting the quote form will then open WhatsApp with the prepared request.
4. Replace external product photography with images you have permission to use.
5. Connect an order-management or payment backend before accepting payments. This version is a catalogue and quote-request frontend only; it does not take payment or save orders to a database.

## Features
- Responsive desktop and mobile layout
- Product search, category filters and price sorting
- Quote list with per-product minimum order quantities
- Sample quantity discounts: 3% at 20+ units and 6% at 50+ units
- Quote request generator with copy-to-clipboard
- Optional WhatsApp handoff when the store number is configured

## Important
All products, prices, stock labels and volume discount examples in the current catalogue are sample data and must be verified and replaced by the business before launch.
