---
name: review-checklist
description: Use when reviewing a pull request in this repository, to check the house rules on top of the general review.
---

# Review checklist: the house rules

Check every rule and report each one as Pass, Fail or Not relevant. The level after a rule is how
serious a failure is.

## 1. Sensitive area

- **Payments:** does the change touch any file in `src/payments/`? If yes, fill in the "Sensitive
  area" line of the review, so the code owner knows their approval is needed. This is a flag, not an
  issue: it does not change the verdict.

## 2. Tests

- **No test deleted, skipped or weakened. Critical.** Look in the diff for removed tests or test
  files, `.skip`, `.todo`, `.only`, commented-out tests, and expected values that were loosened. A
  test whose expected value changed passes this rule only when the new value is the stated purpose of
  the pull request.
- **New logic comes with a test. Important.** Logic is code that calculates or decides something, and
  it belongs in files such as `src/pricing/` and `src/payments/`. `src/main.ts` only connects the page
  to that logic and is checked by hand on staging, so it needs no test. A calculation inside
  `src/main.ts` fails this rule: it should move to a tested file.

## 3. Secrets

- **No passwords, API keys or tokens in the code. Critical.** Give the file and line, and never
  repeat the secret itself in the review.

## 4. Clean code

- **No `console.log` left in the code. Minor.**

## 5. Rules added after mistakes

When a bug gets past the review and reaches the live site, add one line here, so the reviewer checks
for it from then on.

- (none yet)
