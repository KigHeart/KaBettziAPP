# Backend contract v1

Status: proposed interface for engineering review. This document does not authorise production lending, credit assessment, payments, or collection.

## 1. Boundary

The mobile client is an untrusted presentation layer. The service owns identity, validation, consent records, request state, audit events, and (only after separate approval) any financial ledger. The client must never be authoritative for balances, fees, eligibility, repayment status, or settlement.

The current app remains a local demonstration. Its affordability arithmetic and sample offer terms are not sent to a server. Do not connect the prototype screens to these endpoints until authentication, privacy notices, retention rules, security review, and the relevant legal/partner approvals are complete.

## 2. API conventions

- Base path: `/v1`; HTTPS only.
- JSON request and response bodies use UTF-8.
- Timestamps: RFC 3339 UTC.
- Dates: ISO 8601 calendar dates (`YYYY-MM-DD`).
- Currency: explicit ISO 4217 code. KES amounts are integer minor units (cents); never use floating-point values for money.
- IDs: opaque server-generated identifiers. Do not expose sequential database keys.
- Authentication: `Authorization: Bearer <access-token>`; tokens are short-lived and scoped. Refresh-token handling belongs in the auth design, not app storage logs.
- Mutating requests require an `Idempotency-Key` (random UUID); the server stores the key, request hash, and final response for a bounded documented period. Reuse with a different request body returns `409 idempotency_key_reused`.
- Responses must not contain internal risk scores, model reasoning, secrets, provider credentials, or unnecessary personal data.

## 3. Error envelope

Use RFC 9457-style problem details with stable machine-readable extensions:

```json
{
  "type": "https://api.kabetzi.example/problems/validation",
  "title": "Request validation failed",
  "status": 422,
  "code": "validation_failed",
  "detail": "One or more fields are invalid.",
  "field_errors": [
    { "field": "phone_e164", "code": "invalid_format" }
  ],
  "request_id": "req_opaque"
}
```

Do not return stack traces, SQL errors, provider payloads, or sensitive values in errors.

## 4. Initial endpoints

### Health

`GET /v1/health/live`

Process liveness only. No dependency checks and no sensitive information.

`GET /v1/health/ready`

Readiness for orchestrator use. Return only a generic ready/unavailable result; do not disclose dependency names or connection details publicly.

### Current user

`GET /v1/me`

Returns the authenticated account's minimum profile:

```json
{
  "user_id": "usr_opaque",
  "profile": {
    "full_name": "Example User",
    "phone_e164": "+2547XXXXXXXX",
    "profile_status": "incomplete"
  }
}
```

`PATCH /v1/me/profile`

Request:

```json
{
  "full_name": "Example User",
  "phone_e164": "+2547XXXXXXXX"
}
```

Rules:
- Validate and normalize phone numbers server-side; do not trust client regex checks.
- A phone number is not verified merely because it was submitted.
- Verification is a separate challenge flow, rate-limited and audited.
- Do not collect national ID, biometrics, contacts, or precise location in this initial profile contract.

### Affordability preview

No remote endpoint in v1. The current calculation stays on-device and is explicitly a budgeting illustration, not an assessment, credit score, eligibility test, or lending decision.

If a later approved product requirement needs server-side storage, design a separately consented endpoint with a data-minimisation and retention review first. Do not silently start uploading income or expenditure from the existing screen.

### Loan application intake — disabled by default

`POST /v1/loan-applications`

This endpoint must return `404 feature_not_available` or `503` while the feature flag is off. It must not be enabled by a mobile release. Enablement requires documented legal, regulatory, lender-partner, privacy, security, and operational approval.

Proposed request shape for future review only:

```json
{
  "requested_amount": { "currency": "KES", "minor_units": 250000 },
  "purpose_category": "other",
  "consent": {
    "terms_version": "versioned-document-id",
    "privacy_notice_version": "versioned-document-id",
    "accepted_at": "2026-12-14T09:00:00Z"
  }
}
```

The server must derive the user identity from the access token, not a user ID in the body. Consent timestamps are server-recorded; client timestamps are evidence only. Reject unknown purpose categories and unsupported currency codes. Do not include betting, gambling, or wagering purposes in an enabled application flow absent written legal clearance.

A successful future response may acknowledge receipt only:

```json
{
  "application_id": "app_opaque",
  "status": "received",
  "created_at": "2026-12-14T09:00:01Z"
}
```

It must not imply approval, offer, disbursement, or a credit decision.

### Application status — disabled with intake

`GET /v1/loan-applications/{application_id}`

When enabled, enforce ownership at the query boundary. Return a narrow state enum such as `received`, `in_review`, `action_required`, `closed`; never expose internal underwriting notes or other customers' data.

## 5. State and money invariants

- Client calculations are previews only. The server recalculates every value it accepts.
- Store monetary values as integer minor units plus currency; reject negative amounts and overflow.
- Never infer a repayment schedule from a single due date.
- No offer may be constructed from user-entered demo fees. A future offer must be generated from an identified, authorised lender product and immutable versioned terms.
- No payment, disbursement, repayment, refund, reversal, or settlement endpoint belongs in this first contract.
- If financial operations are later approved, use a separate ledger boundary with balanced double-entry postings, immutable posted entries, idempotent commands, reconciliation, and explicit reversal entries. Provider callbacks are untrusted input until signature, replay, amount, currency, account, and state checks pass.

## 6. Rust service layout

Start as a modular monolith; do not split into network services prematurely.

```text
backend/
  Cargo.toml
  crates/
    api/             # HTTP routing, auth extraction, request/response DTOs
    application/     # use cases and transaction orchestration
    domain/          # IDs, value objects, state transitions, invariants
    persistence/     # PostgreSQL repositories and migrations
    security/        # token verification, rate limits, redaction
    audit/           # append-only business/security events
```

Dependency direction: `api -> application -> domain`; persistence implements application-owned ports. Domain must not depend on HTTP, SQL, mobile DTOs, or payment providers. Keep provider adapters outside the domain.

Recommended implementation properties:
- Rust stable, deny unsafe code in application/domain crates unless a reviewed exception is documented.
- PostgreSQL as production system of record; SQLite may be used for isolated tests, not production financial records.
- SQL migrations are reviewed, forward-only, and tested against a clean database.
- Structured logs use request IDs and opaque entity IDs; redact tokens, phone numbers, financial inputs, and identity data.
- Rate-limit authentication, verification, and all state-changing routes.
- Enforce per-user authorization in repository queries, not only in route handlers.
- Use database transactions for state changes and their audit event.
- Add contract tests for validation, idempotency, authorization, replay, and state transitions.

## 7. Security and privacy gates

Before any non-demo user data is transmitted:
1. Publish and version the privacy notice and terms; record affirmative, specific consent where required.
2. Define data controller/processor roles, lawful basis, retention, deletion, access, and incident procedures.
3. Complete threat modelling, dependency review, secrets management, encryption-in-transit and at-rest checks, and independent security testing.
4. Confirm applicable Kenyan regulatory obligations and partner permissions with qualified counsel and the relevant institutions.
5. Verify that the feature flags are server-controlled, audited, and default-off in every environment.

## 8. Deliberately excluded from v1

No credit scoring or automated eligibility decision; no lender marketplace matching; no loan offer issuance or acceptance; no M-Pesa/Daraja integration; no wallet or balance; no deposit, disbursement, repayment, collection, betting, or gambling integration; no production financial ledger.

## 9. Acceptance criteria

- OpenAPI specification can be generated from the implemented DTOs and routes without undocumented fields.
- Every endpoint has authentication, authorization, validation, and error-contract tests appropriate to its risk.
- Idempotency tests prove duplicate commands cannot create duplicate state changes.
- A user cannot read or mutate another user's records by changing an opaque ID.
- Sensitive fields are absent from logs, traces, metrics labels, and error responses.
- Disabled financial features remain inaccessible even when called directly outside the mobile app.
