# DIMA PAY

DIMA PAY is a payment gateway platform by DIMA. This repository contains the merchant-facing GitHub Pages site and Cloudflare Worker API source.

- Frontend: https://dvoltty.github.io/dimapay/
- API: https://dima-pay-api.dvoltty.workers.dev
- Database: Cloudflare D1 database dima-pay-gateway
- Processor: Paystack

## Worker setup
Bind D1 as `DB` to database `dima-pay-gateway`. Add Worker secrets: `PAYSTACK_SECRET_KEY` (test key first), `PAYSTACK_WEBHOOK_SECRET` (webhook signing secret), and `ADMIN_SECRET` (strong random secret for merchant approvals).

Paystack webhook URL: `https://dima-pay-api.dvoltty.workers.dev/api/webhooks/paystack`

## API
- `POST /api/merchant/apply` — public merchant application
- `POST /api/admin/merchants/approve` — admin-only merchant approval and one-time API key creation (X-Admin-Secret)
- `POST /api/checkout/initialize` — merchant-authenticated checkout initialization; amount is NGN kobo
- `GET /api/transactions/{reference}` — merchant-authenticated transaction lookup
- `GET /api/merchant/transactions` — merchant-authenticated recent transactions
- `POST /api/webhooks/paystack` — signed Paystack webhook receiver

Never put Paystack secret keys in frontend code or GitHub. Live processing requires Paystack account configuration, tested webhooks, approved merchant settlement arrangements, and applicable compliance review.