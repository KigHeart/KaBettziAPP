# KaBetzi development roadmap

## Milestone 0 — Foundation
- [x] Initialize repository documentation.
- [ ] Add Expo React Native TypeScript application.
- [ ] Establish formatting, linting, type-checking, and tests.
- [ ] Add design tokens and navigation.
- [ ] Add CI for pull requests.

## Milestone 1 — Mobile product prototype
- [ ] Welcome and onboarding.
- [ ] Authentication prototype using synthetic accounts.
- [ ] Borrower dashboard.
- [ ] Loan request and transparent offer screens.
- [ ] Repayment schedule and simulated repayment.
- [ ] Lender dashboard and risk disclosures.
- [ ] Admin operations prototype.

## Milestone 2 — Financial domain
- [ ] Define loan and repayment state machines.
- [ ] Implement money types using integer arithmetic.
- [ ] Implement double-entry ledger.
- [ ] Enforce balanced journal posting.
- [ ] Add idempotency and concurrency controls.
- [ ] Add audit events and reconciliation reports.
- [ ] Test default, reversal, partial repayment, and duplicate-event cases.

## Milestone 3 — Backend and payment sandbox
- [ ] Rust API and PostgreSQL migrations.
- [ ] Authentication and role-based authorization.
- [ ] Simulated payment provider.
- [ ] Daraja sandbox adapter after access is configured.
- [ ] Callback validation and reconciliation.
- [ ] End-to-end tests.

## Milestone 4 — Governance and controlled pilot readiness
- [ ] Confirm the legal entity and lending permissions.
- [ ] Obtain Kenyan legal review of the proposed borrower, lender, and betting-related model.
- [ ] Confirm CBK and gambling-regulatory requirements as applicable.
- [ ] Complete privacy, security, consumer-protection, and operational reviews.
- [ ] Document approval gates before any real-money or betting-related flow is enabled.

## Definition of done

A feature is not complete merely because a screen works. It must have validated inputs, server-side authorization, defined state transitions, error handling, auditability, tests, and accessible user feedback. Financial features additionally require ledger and reconciliation tests.
