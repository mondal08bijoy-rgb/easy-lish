# Easylish Academy Website

A responsive React + Vite multi-page website for Easylish Academy by HEM Sir.

## Pages
- Home
- Courses (interactive category filters)
- About HEM Sir / teaching approach
- Contact (enquiry form opens WhatsApp with a pre-filled message)

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. For production build:
   ```bash
   npm run build
   ```

## Deploy
Push the project to GitHub and connect it to Render as a Static Site.
- Build command: `npm install && npm run build`
- Publish directory: `dist`

If using a different host, configure SPA fallback so routes such as `/courses`, `/about`, and `/contact` serve `index.html`.

## Before publishing
- Confirm the academy's current batch names, schedules, fee information and trial-class availability.
- Confirm that HEM Sir's profile wording and affiliation details are approved.
- Confirm phone numbers, email, address, social links and domain ownership.
- Add approved testimonials, student results and real academy photos only with permission.

The website does not invent fee amounts or fixed class schedules. Enquiry form data is not stored; it is passed into a WhatsApp message for the visitor to send.
