# Portfolio visitor statistics — setup (not enabled)

This website is a static site hosted on GitHub Pages. No visitor tracker, measurement ID, or shared visitor count is currently configured. Do not publish a made-up counter or assume the prior count is zero. Search Console measures only clicks from Google Search, not total site visitors.

## Collect measured data

1. In the owner's Google Analytics account, create a GA4 property and web data stream for `https://nooriking.github.io/M.Sajadnoori/`. Select the appropriate time zone and record the actual start date. Use the stream's issued measurement ID (`G-...`); do not invent it. Never publish administrative credentials.
2. Review the privacy notice, data retention, consent and analytics settings with the owner before enabling analytics. Do not send names, email addresses, phone numbers, full contact/feedback message text or other personal data to GA4. Disable any unnecessary collection.
3. Add the standard Google tag once to the shared HTML head in `build.cjs` (not to individual generated pages). Build and confirm the tag is present once on both homepages and all 68 project pages. Verify collection using GA4 Realtime/DebugView and distinguish test/internal traffic from audience traffic.
4. Measure page views, users/sessions, landing pages and referral sources; use link clicks for CV download/contact/WhatsApp as a separate event, never as a completed inquiry or sale. Record only aggregate statistics. Add source tags to future authorized social links.
5. Use the private GA4 dashboard first to assess data quality. Link Search Console to GA4 separately if available; do not combine the two systems' metrics as site visitors.

## Public visitor statistics (optional, after data exists)

The public site can display a dated, verified summary, for example **Visitors in the last 30 days** (GA4 Total users, not unique people with certainty), **Page views** and **Last updated** from the same window. Include collection start date and clear source. No number should appear until a real measurement is available. A client-side storage counter counts only that browser and is unsuitable for site-wide traffic.

Because GitHub Pages cannot securely run an analytics API server, keep private credentials in an owner-controlled backend/serverless worker or scheduled job with least-privilege access. Read the actual aggregate metrics there and export only validated public aggregate values (no raw event data, user identifiers, or credentials) to a public JSON file or endpoint. Keep the section hidden on missing/invalid/unavailable or stale data; never publish administrative access tokens or service-account keys. Review the result before deployment.

See Google's official guides:
- GA4 setup: https://support.google.com/analytics/answer/14183469
- GA4 reports: https://support.google.com/analytics/answer/9226752
- Search Console sitemap and indexing: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Requesting a recrawl: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
