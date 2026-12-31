# AI reviewer practice

A practice project: an AI reviewer that checks every pull request after the automatic tests pass,
and before a person approves it.

The app it reviews is a small, made-up booking page written in TypeScript. All names, prices and
code here are invented for practice.

## Run it

You need Node.js (the current LTS version).

- `npm install`: download the tools the project uses
- `npm run dev`: open the page on your computer
- `npm run check`: run every check (lint, type check, build and tests)
