# KaBetzi architecture

## 1. Mobile application

Use React Native, Expo, and TypeScript for a single Android/iOS application.

Suggested feature areas:
- `auth`: registration, sign-in, session handling, and device security.
- `borrower`: eligibility, loan request, offer review, repayment, and history.
- `lender`: capital overview, portfolio, repayments, and risk disclosures.
- `payments`: payment initiation, status, receipts, and reconciliation views.
- `account`: profile, consent, privacy, support, and restrictions.
- `shared`: design system, navigation, validation, and API client.

The mobile client is an untrusted presentation layer. It must not calculate authoritative balances, approve credit, determine final pricing, or mark payments as settled.

## 2. Backend

Use a modular Rust service boundary. A practical initial layout is:
- API and authentication
- User and identity-verification workflows
- Credit decisioning and affordability
- Loan origination and servicing
- Double-entry ledger
- Payment orchestration and reconciliation
- Notifications
- Administration and audit

Keep domain logic independent of HTTP handlers and third-party providers.

## 3. Data and accounting

Use PostgreSQL for durable application and financial data.

Financial invariants:
- Every posted journal entry balances: total debits equal total credits.
- Posted ledger entries are immutable; corrections use compensating entries.
- A payment request is not a settled payment.
- Provider callbacks are authenticated, validated, deduplicated, and reconciled.
- Every state transition has an actor, timestamp, reason, and correlation identifier.
- Monetary values use integer minor units (Kenyan shillings represented as whole shillings where the product's currency precision permits); never use floating-point arithmetic for money.

Initial core entities:
- users
- identity_checks
- borrower_profiles
- lender_profiles
- loan_applications
- loan_offers
- loans
- repayment_schedules
- payment_intents
- payment_events
- ledger_accounts
- journal_entries
- journal_lines
- risk_assessments
- consents
- audit_events

## 4. Provider adapters

Define interfaces for payment providers rather than embedding provider-specific behavior in loan or ledger logic.

The first adapter can be a deterministic simulator. A Daraja sandbox adapter can follow after credentials and integration requirements are available. Production credentials must remain server-side.

Any betting-platform adapter must remain disabled. Do not route credit proceeds to betting wallets or facilitate credit-funded wagers unless Kenyan counsel confirms the exact model is lawful and required regulatory approvals are documented.

## 5. Security and operations

- Server-side authorization on every sensitive operation.
- Least-privilege roles for borrower, lender, support, compliance, and administrator.
- Strong session handling and secure secret management.
- Rate limiting and abuse detection.
- Encryption in transit and appropriate protection at rest.
- Redacted logs; never log credentials, PINs, or full sensitive identity data.
- Explicit consent and data-retention policies.
- Tested backups and recovery procedures.
- Append-only audit history for financial and administrative actions.

## 6. Environments

1. Local development with seeded synthetic users and simulated money.
2. CI with unit, integration, and migration tests.
3. Provider sandbox for payment testing.
4. Production only after security review, operational readiness, and regulatory clearance.

## 7. Architectural decision

Start with a modular monolith rather than microservices. Keep clear domain boundaries and provider interfaces so components can be separated later if scale and operational needs justify it.
