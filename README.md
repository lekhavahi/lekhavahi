# LekhaVahi homepage

LekhaVahi is a marketing homepage for a digital bookkeeping product built for Indian businesses. The site introduces LekhaVahi as a familiar, digital `vahi` (account book) for managing invoices, payments, stock, and GST information in one place.

The homepage is designed around a simple product story: help shopkeepers and other business owners understand their business records without losing the familiarity of the traditional account book.

## What this repository contains

This repository contains the public-facing LekhaVahi website, including:

- A responsive landing page with the product introduction and brand story.
- Product preview sections for bookkeeping and reports.
- Pricing and support calls to action.
- A sales/contact page with server-side form validation.
- English and Gujarati typography and brand assets.
- A Resend-powered contact email integration.

This repository currently contains the homepage and contact experience. It does not contain the LekhaVahi bookkeeping application or any production customer data.

## Technology

- [Next.js](https://nextjs.org/) 16 with the App Router
- React 19
- TypeScript
- CSS Modules
- `lucide-react` for interface icons
- Local Manrope, Fraunces, and Noto Sans Gujarati fonts
- Resend API for contact form delivery

## Project structure

```text
app/
├── page.tsx                 # Homepage
├── layout.tsx               # Root layout and metadata
├── page.module.css          # Homepage styles
├── app-preview.tsx          # Product preview section
├── reports-preview.tsx      # Reports preview section
├── questions.tsx            # Frequently asked questions
├── contact/                 # Contact page and server action
└── fonts/                   # Local brand fonts
public/
├── shopkeeper.webp          # Homepage hero artwork
└── vahi.webp               # Brand story artwork
```

## Requirements

- Node.js 20 or newer
- npm

## Getting started

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Environment variables

The contact form sends enquiries through Resend. Copy `.env.example` to `.env.local` and provide the values for a working email integration:

```dotenv
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=verified-sender@example.com
```

`RESEND_FROM_EMAIL` must be a sender address or domain verified with Resend. If either value is missing, the contact form returns a helpful failure message instead of sending an email.

## Available commands

```bash
npm run dev      # Start the local development server
npm run build    # Create a production build
npm run start    # Serve the production build
npm run lint     # Run ESLint
```

## Deployment

Build the project with `npm run build`, then serve it with `npm run start`. Configure the production `RESEND_API_KEY` and `RESEND_FROM_EMAIL` values in the hosting provider's environment settings. Never commit `.env.local` or API keys to the repository.

## Ownership and license

Copyright © 2026 LekhaVahi. All rights reserved.

This is **proprietary, private software**. No permission is granted to use, copy, modify, distribute, sublicense, publish, sell, or create derivative works from this repository or any part of it without prior written permission from the copyright owner.

The source code, design, copy, branding, fonts as bundled, images, and other assets are protected materials. This repository is not open source and is not licensed for reuse by third parties. See [`LICENSE`](./LICENSE) for the complete terms.

## Contact

For authorised access, licensing, or partnership enquiries, contact the LekhaVahi team through the website or email `sales@lekhavahi.in`.
