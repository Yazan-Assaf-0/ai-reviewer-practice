---
name: open-pull-request
description: Use when a developer is ready to open a pull request in this repository, or asks for help with a pull request title or description.
---

# Open a pull request

Write a clear title and description, show them to the developer, and open the pull request only after
the developer approves that exact text.

## Steps

1. Check that the branch is not `main` and that everything is committed: `git status`.
2. Read the changes: `git log main..HEAD` and `git diff main...HEAD`.
3. Ask the developer for what the code cannot tell you: why the change is needed, and the task link.
   If there is no task, write "No task link".
4. Write the title and the five sections below.
5. Show the full text and ask: "Shall I open the pull request with this text?" Then stop and wait.
6. If the developer asks for a change, make it and go back to step 5.
7. After a clear yes, push the branch and open it:
   `git push -u origin HEAD`, then `gh pr create --base main --title "<title>" --body-file <file>`
8. Give the developer the link.

## Title

Short, starting with a verb. Example: "Add discount codes to the booking page"

## Description

```
## What changed
2 to 4 plain sentences.

## Why
The problem it solves. Task: <link>, or "No task link".

## How to test on staging
**Test the new feature**
1. Where to go, what to do, and what should happen.

**Check nothing broke**
1. What already worked near this change, and what should still happen.

## Sensitive areas
Yes or no. If a file in `src/payments/` changed: yes, and name the file.

## Notes for the reviewer
Anything unusual, and decisions made on purpose. If there is nothing, write "None".
```

## Before you show the text

- Every section is filled in, and both parts of "How to test on staging" have at least one step.
- Someone who has never seen the code can follow the test steps.
- "Sensitive areas" matches the list from `git diff --name-only main...HEAD`.
- The reason and the task link came from the developer.
- This repository is public: the text has no secrets, real people's names or company names.

This skill runs no tests. The developer runs `npm run check` first, and GitHub runs the checks again
on the pull request.
