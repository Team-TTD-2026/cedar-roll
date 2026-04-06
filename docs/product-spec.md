# Product Spec

## App goal

The app helps tennis staff take class attendance quickly on mobile and track how often each student attends during a billing cycle.

## Primary users

- Tennis coaches
- Front-desk staff
- Program coordinators

All staff currently have equal permissions to view and edit attendance and student information.

## Platforms

- Primary: mobile
- Future: tablet and lightweight web admin view

## Functional requirements

### Class management

- Support default classes such as `Academy` and `Future Stars`
- Allow staff to create new classes for seasonal programs such as camps
- Store class name, status, and schedule notes

### Student management

- Add students to one or more classes
- Edit student name and contact details
- Track parent or guardian name
- Track parent or guardian phone and email

### Attendance

- Mark attendance from a class roster
- Support alphabetized lookup
- Store attendance date for each check-in
- Allow quick review of recent attendance entries

### Search and filtering

- Filter by class
- Filter by date range
- Search by student last name

### Billing cycle summaries

- Define a billing cycle with a start and end date
- Tally the number of attended sessions per student inside that cycle
- Prepare summaries for download or export

### Google Docs backup

- Generate a backup document for the selected class and date range
- Include billing summary totals and raw attendance records
- Create a new Google Doc for each backup event
- Store the Google Doc id and backup timestamp in a future persistent layer

## Non-functional goals

- Mobile-first UI with large tap targets
- Fast roster search while on court
- Clear records that can be edited by staff
- Straightforward reporting

## Recommended roadmap

### Phase 1

- In-app class and student management
- Attendance marking
- Date and class filters
- Billing cycle tallies

### Phase 2

- CSV export
- Google Docs backup
- Basic offline persistence
- Audit history for edits

### Phase 3

- Role-based access if staff permissions diverge
- Parent communication tools
- Payment or invoicing integration
