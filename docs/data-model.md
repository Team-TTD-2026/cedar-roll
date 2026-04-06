# Data Model

## Entities

### Class

- `id`
- `name`
- `season`
- `isActive`
- `notes`

### Student

- `id`
- `firstName`
- `lastName`
- `classIds`
- `guardianName`
- `guardianPhone`
- `guardianEmail`
- `createdAt`
- `updatedAt`

### AttendanceRecord

- `id`
- `studentId`
- `classId`
- `attendanceDate`
- `recordedBy`
- `createdAt`

### BillingCycle

- `id`
- `label`
- `startDate`
- `endDate`

### BackupJob

- `id`
- `provider`
- `documentTitle`
- `externalDocumentId`
- `createdAt`
- `classFilter`
- `startDate`
- `endDate`
- `status`

## Relationships

- A class has many students
- A student can belong to many classes
- A student has many attendance records
- A billing cycle contains many attendance records through date filtering
- A backup job references a filtered export snapshot

## Example queries

### Find students in a class

- Filter students where `classIds` contains the target class id

### Attendance between two dates

- Filter attendance records where `attendanceDate` is between `startDate` and `endDate`

### Billing cycle tally

- Group attendance records by `studentId`
- Count records within the selected cycle

## Suggested future backend tables

- `classes`
- `students`
- `student_classes`
- `attendance_records`
- `billing_cycles`
- `staff_users`
