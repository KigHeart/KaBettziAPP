# KaBetzi mobile design system

## Direction

KaBetzi should feel like a dependable local financial service: quiet, legible, warm and precise. It should not resemble a casino, a sportsbook, a crypto exchange, or a generic generated fintech template.

The interface takes cues from established African digital-credit products for clarity and familiar financial journeys, while using its own restrained visual identity.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| Canvas | `#F4F2EA` | Warm neutral page background |
| Surface | `#FFFFFF` | Main content surfaces |
| Forest | `#244B3A` | Primary actions and key financial surfaces |
| Forest deep | `#19392C` | Deep emphasis |
| Sage | `#DCE6D9` | Quiet supporting surfaces |
| Ink | `#202820` | Main text |
| Muted ink | `#687166` | Supporting text |
| Amber | `#C18A3A` | Limited attention and caution |
| Line | `#E4E5DC` | Dividers and restrained borders |
| Danger | `#A34F45` | Errors and destructive actions |

Use colour semantically. Green is not proof that a transaction succeeded; success states must be driven by verified backend state. Amber is not used as a decorative accent on every screen.

## Typography and layout

- Use the platform system font stack; do not add a display font merely to make the interface look designed.
- Use tabular numerals for monetary values when a custom numeric typeface is introduced.
- Prefer a clear hierarchy: one page title, concise section labels, readable body text and small metadata.
- Use an 8-point spacing rhythm, with larger gaps between sections than within components.
- Cards are reserved for grouped information. Do not wrap every row or label in a card.
- Use modest corner radii, thin borders and minimal elevation. Avoid glassmorphism and heavy shadows.

## Interaction

- Every primary action must have a clear verb and a visible next step.
- Show the amount, all fees, total repayment and due date before acceptance.
- Use explicit loading, empty, error, success and pending states.
- Never infer payment success from a request being sent. Only verified provider callbacks and reconciled ledger entries can produce a settled state.
- Keep the app usable on small Android screens and with larger system text.
- Use familiar mobile navigation and native platform behaviour where possible.

## Product integrity

The current app is a simulated-money prototype. Never display sample balances as real available funds. Clearly label demo states. Real lending, payment and any gambling-adjacent flows remain disabled pending legal and regulatory approval.
