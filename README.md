# VISSO — Digital Business Platform

VISSO is a Russian-language digital business platform prototype with a marketplace, AI employee catalog, team builder, creative studio, integration directory and personal cabinet.

## Repository

- GitHub: https://github.com/koselkovavera3-byte/VYSSO
- Branch: `main`
- Entry point: `index.html`
- Hosting target: Vercel
- Supabase project: `sneektiqtnkkvpshgths` (eu-west-1)

## Implemented in the repository

- [x] Responsive icy-blue / white visual system and client-side section navigation
- [x] Marketplace with service cards, search, filters and request form
- [x] 32 AI employee cards and role profiles
- [x] Six ready-made AI team packages
- [x] Custom AI team builder with employee search, selection, team name and goal
- [x] Creative Studio catalogue: Design, Video and Sound
- [x] Integration Center catalogue with 11 service categories
- [x] Personal cabinet UI
- [x] Supabase Auth client flows: sign-up, sign-in, email confirmation flow, password reset and sign-out
- [x] Marketplace inquiry intake through the `visso-intake` Edge Function
- [x] Server-side optional access-token validation and association of authenticated inquiries with their owner
- [x] User-scoped inquiry history protected by database RLS
- [x] Saved AI teams through the `visso-teams` Edge Function, with per-user database access policies
- [x] Basic anti-abuse controls on public inquiry intake: validation, honeypot and rate limiting

## SEO and metadata

- Russian-language page title and meta description are set.
- Open Graph title, description, locale and site name are set for link previews.
- Twitter summary metadata and an SVG favicon are included.
- A canonical URL, `og:url`, `og:image`, `robots.txt` and `sitemap.xml` are intentionally not set until the production domain is verified. Do not point search engines or link previews at an unverified Vercel hostname.

## Backend and security layout

Supabase stores inquiry and saved-team records. Browser code uses only the public publishable key. The Supabase service-role key is intended to remain in Edge Function secrets and must never be placed in client code.

- `public.visso_inquiries`: inquiry records; public direct writes are revoked; authenticated users can read only their own records.
- `public.visso_teams`: saved team compositions; row-level security policies restrict select/insert/update/delete to the owning authenticated user.
- `visso-intake`: public inquiry intake endpoint; validates an optional bearer token server-side before attaching a user ID.
- `visso-teams`: authenticated team CRUD endpoint; validates the bearer token server-side and scopes operations to that user.

## Verification status — read before treating features as production-ready

**Verified**
- One real anonymous test inquiry submitted through the website was confirmed in `public.visso_inquiries` (`user_id` is null). This verifies the public intake path only; it does not verify authenticated inquiry ownership or cabinet history.
- Database policies and grants were inspected.
- Edge Function deployments and their server-side token-validation logic were inspected.
- The latest `index.html` passed static JavaScript syntax checks; internal element references and section links were checked.
- The employee catalogue contains 32 cards and 32 corresponding profiles.
- Employee cards and role profiles are present for the 32-role catalogue; role descriptions and request flows are implemented in the frontend.
- The owner inbox UI and `visso-admin` request handlers are present in `index.html`; the deployed function's trusted `app_metadata` authorization check was inspected. Live owner authorization and status updates have not been tested in a browser.

**Implemented but not yet verified end to end**
- Real user sign-up, email confirmation, sign-in and password reset in a browser.
- Authenticated inquiry ownership and the cabinet's inquiry history with multiple user accounts.
- Saved-team create, edit, delete and reload flows for a real authenticated user.
- Full browser interaction and responsive behavior on the deployed production site.

A static code check or successful database migration is not an end-to-end test. Keep these capabilities labelled accordingly until browser tests pass.

## Not implemented / not live

Do not advertise these as operational:

- Checkout, payment processing, refunds and order fulfilment
- Execution of AI employee tasks, production LLM runtime, tool permissions and audit traces
- Live third-party integrations (Telegram, Bitrix24, Yandex, amoCRM, VK, email, Sheets, API and webhooks)
- Functional creative generation, editing, rendering, publishing and asset storage
- Automated customer notifications
- End-to-end owner/admin inbox verification: the inbox UI and `visso-admin` calls are implemented, and the Edge Function is deployed; trusted admin-role assignment and real browser authorization/status-update tests remain pending

A catalogue card or integration description is not proof of a live connection.

## Local development

The current site entry point is `index.html`, which contains the page styles and main browser JavaScript inline and loads the Supabase JS module from the browser. `app.js` and `styles.css` are present in the repository but are not linked by the current HTML entry point. No bundler build is currently defined.

- Serve the repository root with a local static HTTP server.
- Open the local site through that server (not as a `file://` URL), because browser modules and Supabase requests require a web origin.
- Configure the Supabase Auth redirect URLs for each intended local or production origin before testing email confirmation and password reset.
- Do not add service-role credentials to frontend files.

## Vercel deployment

The intended production branch is `main`. The connected Vercel account has not exposed a Vercel project linked to this repository; project creation through the available connection returned HTTP 403. The hostname previously supplied by the owner (`https://vysso-rj84.vercel.app`) has not been verified against the current GitHub commit. Import the repository manually into the correct Vercel account/team, then verify the deployment and production domain in Vercel.

## Product and safety principles

1. Show only real, verified capabilities and label planned functionality clearly.
2. Keep credentials and service-role keys server-side.
3. Require explicit authorization for external actions, payments and publishing.
4. Scope customer data to its owner and verify access controls.
5. Record meaningful AI actions and outcomes before claiming auditable execution.
6. Test each integration and workflow end to end before marking it live.
7. Prioritize a small, reliable launch scope over speculative infrastructure expansion.

## Visual direction

Premium, clean and readable: cold blue, ice blue, silver accents and white surfaces; restrained glass effects; generous whitespace; consistent responsive behavior.


## Owner inquiry inbox access

The owner inbox is served by the `visso-admin` Edge Function. It returns inquiry contact details or changes inquiry status only after the server validates the caller's Supabase access token and confirms the trusted `app_metadata.role = "admin"` (or `app_metadata.roles` contains `"admin"`). Client-editable `user_metadata` is never used for authorization. The service-role key remains server-side.

To grant the owner account access, an authorized project administrator must open Supabase Dashboard → Authentication → Users → select the verified owner account → edit **Raw App Meta Data** and set:

```json
{"role":"admin"}
```

Preserve any existing app metadata fields when editing. Do not put this role in User Metadata and do not let users set it from the website. After saving, the owner should sign out and sign back in so the new authorization claim is present. Until this trusted role is assigned, the inbox remains hidden and the endpoint rejects the account with 403.
