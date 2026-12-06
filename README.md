# QUBITHRS Technology Solutions

Static multi-page web platform with a Node.js development/API server (`server.js`) and GitHub Pages deployment workflow.

## Structure

- `index.html`, `about.html`, `industries.html`, `portfolio.html`, `service-detail.html`, `contact.html`, `privacy.html`, `terms.html` — public pages
- `styles/` — base tokens (`main.css`), component styles (`components.css`), service detail (`service-clean.css`), responsive rules (`responsive.css`)
- `scripts/` — centralized data (`data.js`), UI rendering (`main.js`, `service-detail-clean.js`, `modal.js`), and contact handling (`contact.js`)
- `server.js` — static file server (with HTTP `206` byte-range video delivery) and `POST /api/contact` + `GET /api/health`
- `tests/smoke.test.cjs` — isolated smoke tests (JS syntax, CSS brackets, asset checks, live server & contact API tests)

## Local Development

```bash
node server.js
```

### Environment Variables

- `PORT` — HTTP port (default `3000`)
- `QUBITHRS_DATA_DIR` — directory for `inquiries.jsonl` (default `./data`)
- `TRUST_PROXY` — set to `true` when running behind a reverse proxy to read `X-Forwarded-For` for rate limiting
- `ALLOWED_ORIGINS` — comma-separated list of allowed CORS origins for `/api/*` (defaults to `https://qubithrs.com,https://saurabhpandey0924-sys.github.io`, plus `localhost` / `127.0.0.1` for local dev)
- `LEAD_WEBHOOK_URL` — optional webhook URL notified via `POST` JSON when a contact inquiry is persisted
- `window.QUBITHRS_CONTACT_ENDPOINT` — optional frontend override URL for `POST` inquiries when hosting static files separately from the Node API (falls back to `mailto:qubithrs@gmail.com` on static hosts without `/api/contact`)

## Testing

```bash
node tests/smoke.test.cjs
```

Tests run against an ephemeral port and an isolated temporary `QUBITHRS_DATA_DIR` so existing inquiry data is never modified or deleted.

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) runs `node tests/smoke.test.cjs`, assembles only static production files into `dist/`, and deploys `dist/` to GitHub Pages.
