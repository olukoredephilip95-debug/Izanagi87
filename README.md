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

 
## Supabase Auth integration
- Email/password sign-up and sign-in are provided by `public/login.html`.
- Signed-in customers can update their own details on `/account.html`; the Worker validates the session cookie before serving this route.
- `public/auth.js` uses the Supabase publishable key. It is intended for browser use; never put a Supabase secret or service-role key in the frontend.
- The Worker uses `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` from `wrangler.jsonc` to validate short-lived HttpOnly sessions. When a Worker session expires, the login page re-establishes it from the Supabase browser session. The publishable key is safe to expose; do not add a service-role key.
- The `public.profiles` table is protected by RLS. Users can only read, insert and update the row whose ID matches their authenticated user ID.
- Before launch, set the Supabase Auth Site URL and redirect allowlist to the deployed PHISTHER hostname (and your local development URL). Confirm the email provider and email-delivery settings.
- The customer account route is protected, but staff/admin permissions are not implemented yet. Do not treat a normal customer account as an administrator.

 
### Supabase URL configuration
In Supabase Dashboard → Authentication → URL Configuration:
- Set Site URL to `https://phisther.phisther.workers.dev`.
- Add `https://phisther.phisther.workers.dev/**` to Redirect URLs.
- For local development, also add `http://localhost:8787/**`.
