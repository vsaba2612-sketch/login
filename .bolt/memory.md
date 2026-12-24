# Project memory

## Product intent & audience

- Auth demo app: a sign-in form accepting a combined "User ID / email / mobile" identifier, plus password and OTP fields; not yet clear if it targets admins specifically (field label mentions Admin ID).
- Indian-market context inferred: phone validation is a 10-digit Indian mobile number with optional +91 prefix.
- Form is a front-end demo (submission shows a demo notice); no real backend auth observed.

## Brand personality & voice

- Not yet established; form copy is functional and security-focused ("Sign in securely").

## Visual design & UX direction

- Single sign-in card layout with icon-decorated inputs (e.g., volume icon existed for a voice CAPTCHA control).
- Validation feedback is delivered via native `alert()` blocking submission, then the demo notice on success — no inline field-level error UI yet.
- Preference observed from user behavior: minimal, surgical edits — changes must not touch design, text, or unrelated features.

## Decisions, constraints & rationale

- Voice CAPTCHA button ("Use an accessible text alternative") was removed at user request; `Volume2` icon import removed with it. Don't reintroduce.
- Validation rules for "Sign in securely" (implemented):
  - Identifier field: not empty; if contains "@" must be valid email; if all digits must be 10-digit Indian mobile (optional +91).
  - Password: min 8 chars with letter, number, symbol.
  - OTP: exactly 6 digits.
  - Invalid → `alert()` + stop; all valid → existing demo notice.
- Form has one combined identifier input (not separate email/phone/ID fields); email vs. phone checks are applied conditionally by content.

## Open questions & assumptions

- Is the identifier field meant to accept all three types (ID, email, mobile), or should they be separate inputs eventually?
- No real authentication/secure storage wiring exists yet; keep future auth requirements and any secrets out of code/memory.
- Inline validation errors vs. `alert()` may be a UX improvement candidate, but user asked for `alert()` behavior — don't change without request.