# KaBetzi

KaBetzi is a mobile-first Kenyan fintech product prototype exploring small-ticket lending, borrower and lender experiences, and mobile-money payment infrastructure.

**Mobile targets:** Android and iOS  
**Initial client direction:** React Native + Expo + TypeScript  
**Backend direction:** Rust services + PostgreSQL  
**Initial operating mode:** Sandbox and simulated money only

## Product boundary

The proposed product has borrower, lender, and administrator experiences. The initial prototype will model loan applications, transparent offers, repayment schedules, portfolio views, and ledger-backed transaction flows using simulated funds.

KaBetzi's proposed betting-related use case requires specialist Kenyan legal review. Section 74 of the Gambling Control Act, 2025 creates restrictions on gambling licensees providing credit to players and acting as agents for credit providers facilitating player credit. Accordingly, this repository must not implement live gambling-purpose credit disbursement, credit-funded betting deposits, or bookmaker credit integrations unless the specific arrangement has received documented legal and regulatory clearance.

## Development principles

- Android and iOS from one maintainable mobile codebase.
- Financial correctness before visual polish.
- Server-authoritative balances; never trust client-side balances.
- Double-entry accounting for money movements.
- Idempotent payment processing and auditable state transitions.
- No live money movement in the prototype.
- No hardcoded pricing, fees, or lender returns.
- Privacy, security, affordability, and responsible-use controls by design.

## Planned capabilities

1. Borrower onboarding and identity-verification workflow.
2. Borrower loan application and offer presentation.
3. Lender capital and portfolio dashboard.
4. Loan lifecycle and repayment simulation.
5. Ledger, reconciliation, and transaction history.
6. M-Pesa sandbox adapter, subject to approved integration access.
7. Administrator operations, risk controls, and audit logs.
8. Disabled partner-adapter interfaces for any future, legally cleared integrations.

## Repository status

The first Expo mobile shell is now in place on the `feat/mobile-app-foundation` branch. It includes the KaBetzi design tokens, four primary tabs, a borrower home dashboard, and placeholder Activity, Borrow, and Account screens. See [Mobile architecture](docs/architecture.md) and [Development roadmap](docs/roadmap.md).

## Run the mobile app

Requirements: Node.js 22.13 or later and npm.

```bash
npm install
npx expo install --fix
npm run start
```

Use the Expo development client or Expo Go compatible with SDK 58 to open the project on Android or iOS. For a local type check, run `npm run typecheck`.

## Important

This is a software prototype, not a licensed lending or gambling service. Do not connect production payment credentials, accept deposits, disburse real loans, or facilitate betting transactions until the operating model and required authorisations have been independently confirmed.
