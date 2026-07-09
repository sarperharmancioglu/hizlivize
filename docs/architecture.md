# Hizli Vize MVP Architecture

## Product direction

Hizli Vize is a confidence-scored visa appointment intelligence product. It should not depend on one fragile social media source. Every source is modeled as an adapter that emits raw signals, and the platform normalizes, deduplicates, scores, verifies, and notifies users.

## MVP scope

- User watch rules for country, city, visa type, date window, notification channels, and minimum confidence.
- Source registry for manual, Telegram, Instagram signal, X signal, official site, webhook, user report, and email adapters.
- Raw signal ingestion endpoint.
- Parser that converts raw text into structured slot signals.
- Confidence scoring based on source reliability and message language.
- Dashboard for slot signals, watch rules, source health, and notification status.

## Adapter contract

Each adapter should emit:

```ts
interface RawSignal {
  id: string;
  sourceId: string;
  rawText: string;
  detectedAt: string;
  sourceUrl?: string;
}
```

Adapters should not send notifications directly. They only collect raw signals. The core pipeline owns parsing, deduplication, matching, and notifications.

## Data model

- `users`
- `watch_rules`
- `signal_sources`
- `raw_signals`
- `slot_signals`
- `notification_events`
- `source_health_events`
- `admin_reviews`

## Risk notes

- Instagram broadcast/channel data should use official Meta access or source-owner cooperation where possible.
- Browser automation against Instagram is brittle and may violate platform rules; keep it optional, isolated, and disabled by default.
- X sources should prefer the official X API. Logged-in page scraping is brittle and should remain outside the core product.
- Official visa sites may use rate limits, queues, or CAPTCHA. Build respectful checks and never assume unlimited polling.
- Notifications must dedupe aggressively to avoid spam and false alarms.

## Next implementation steps

1. Add PostgreSQL schema and Prisma or Drizzle.
2. Add auth and user-owned watch rules.
3. Add Redis-backed ingestion and notification queues.
4. Add Telegram/webhook adapter first.
5. Add X API polling for approved public accounts such as `@ucuzaucak`.
6. Add Firebase Cloud Messaging.
7. Add admin review workflow for low-confidence signals.
