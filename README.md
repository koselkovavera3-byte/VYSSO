# VISSO — Digital Business Platform

VISSO is a Russian-language, responsive front-end for a digital business platform combining a marketplace, AI employee catalog, service packages, creative tools, integrations and a personal cabinet.

## Repository

- GitHub: https://github.com/koselkovavera3-byte/VYSSO
- Default branch: `main`
- Main entry point: `index.html`
- Hosting target: Vercel
- Intended primary domain: https://vysso.vercel.app

## Current implementation

- [x] Responsive icy-blue / white visual system
- [x] Home page and client-side section navigation
- [x] Marketplace overview
- [x] AI Employees overview
- [x] Packages section
- [x] Creative Studio section (Design, Video, Sound)
- [x] Integration Center overview
- [x] Personal Cabinet placeholder
- [x] Mobile navigation and browser history handling
- [x] Honest placeholder states for features that are not connected

## Run locally

This is a static HTML/CSS/JavaScript project. No package installation or build command is required.

Open `index.html` in a browser, or serve the repository root with any static HTTP server.

## Not live yet — do not advertise as working

The current repository provides the front-end structure only. These backend capabilities still require implementation and end-to-end testing:

- User registration, authentication and persistent personal accounts
- Real marketplace inventory, product/service details and ordering
- Checkout, payment processing, refunds and order fulfilment
- AI employee execution/runtime, model connections, permissions and audit history
- Live integrations (Telegram, Bitrix24, Yandex, amoCRM, VK, email, Sheets, API and webhooks)
- Functional creative generation/editing tools and asset storage
- Lead delivery and persistent data storage

A visual card or section is not proof that the corresponding service is operational. Mark a capability live only after a real integration has been connected and tested.

## Vercel deployment

The project is static and can be deployed from the repository root with the Vercel static framework preset / no build command. The deployment hostname `vysso-8hbm.vercel.app` was supplied by the project owner, but its project ownership and Git connection are not currently verifiable through the connected Vercel account. Do not claim that the custom domain `vysso.vercel.app` is attached until it is confirmed in Vercel project settings.

## Product and safety principles

1. Show only real, verified capabilities and clearly label planned functionality.
2. Keep API keys and credentials on the server; never expose secrets in browser code.
3. Require explicit authorization for external actions, payments and publishing.
4. Record meaningful AI actions and outcomes in an auditable trace.
5. Test each integration and workflow end to end before marking it live.
6. Build the smallest reliable launch scope before expanding infrastructure.

## Visual direction

Premium, clean and readable: cold blue, ice blue, silver accents and white surfaces; restrained glass effects; generous whitespace; consistent responsive behavior.
