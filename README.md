# Cedar Roll

A mobile-first starter app for taking class attendance, managing student records, and summarizing attendance by billing cycle.

## What is included

- Product and technical specs in `docs/`
- An Expo + React Native TypeScript starter
- Seed data for classes, students, and attendance records
- A Google Docs backup payload builder and preview card
- Screens for:
  - Today overview
  - Classes and student roster
  - Attendance history
  - Billing cycle summaries

## Core use case

Staff can:

- Create and manage classes such as `Academy`, `Future Stars`, and seasonal programs
- Add or edit students with parent/guardian contact information
- Mark attendance by class or by alphabetized student list
- Filter attendance by date range, class, and student last name
- Review billing cycle totals for each student
- Prepare a Google Doc backup for the current filtered attendance view

## Suggested next steps

1. Install dependencies with `npm install`
2. Start the app with `npm run start`
3. Replace in-memory seed data with persistent storage
4. Wire Google OAuth and the live Google Docs API backup call
5. Add CSV or PDF export for billing summaries
6. Add authentication only if staff permissions diverge later

## Project structure

- `docs/product-spec.md`: product scope and requirements
- `docs/data-model.md`: suggested entities and relationships
- `App.tsx`: app entry point
- `src/types.ts`: core domain models
- `src/data/seed.ts`: sample data
- `src/utils/attendance.ts`: attendance and billing summary helpers
- `src/utils/googleDocsBackup.ts`: Google Doc backup payload builder
- `src/components/`: reusable UI cards and controls

## Google Docs backup approach

The current implementation builds the document title, body text, and a Docs API-compatible `insertText`
request payload in-app. A live backup will require Google sign-in plus calls to:

- `documents.create` to create the Google Doc
- `documents.batchUpdate` to insert the generated attendance backup text

This matches the Google Docs API workflow described in the official docs:

- [Google Docs document workflow](https://developers.google.com/workspace/docs/api/concepts/document)
- [Google Docs batchUpdate](https://developers.google.com/docs/api/reference/rest/v1/documents/batchUpdate)
