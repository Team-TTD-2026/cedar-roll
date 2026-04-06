import { AttendanceRecord, BillingCycle, Student, TennisClass } from "../types";

export const seedClasses: TennisClass[] = [
  {
    id: "academy",
    name: "Academy",
    season: "Year-round",
    isActive: true,
    notes: "Competitive development program",
  },
  {
    id: "future-stars",
    name: "Future Stars",
    season: "Year-round",
    isActive: true,
    notes: "Beginner and intermediate junior players",
  },
  {
    id: "summer-camp",
    name: "Summer Camp",
    season: "Summer",
    isActive: true,
    notes: "Seasonal half-day camp",
  },
];

export const seedStudents: Student[] = [
  {
    id: "s1",
    firstName: "Ava",
    lastName: "Barnes",
    classIds: ["academy"],
    guardianName: "Carla Barnes",
    guardianPhone: "(555) 201-1101",
    guardianEmail: "carla.barnes@example.com",
    createdAt: "2026-03-01",
    updatedAt: "2026-04-01",
  },
  {
    id: "s2",
    firstName: "Liam",
    lastName: "Chen",
    classIds: ["future-stars", "summer-camp"],
    guardianName: "Min Chen",
    guardianPhone: "(555) 201-1102",
    guardianEmail: "min.chen@example.com",
    createdAt: "2026-03-02",
    updatedAt: "2026-04-02",
  },
  {
    id: "s3",
    firstName: "Noah",
    lastName: "Diaz",
    classIds: ["academy"],
    guardianName: "Elena Diaz",
    guardianPhone: "(555) 201-1103",
    guardianEmail: "elena.diaz@example.com",
    createdAt: "2026-03-05",
    updatedAt: "2026-04-03",
  },
  {
    id: "s4",
    firstName: "Mia",
    lastName: "Ellis",
    classIds: ["future-stars"],
    guardianName: "Jordan Ellis",
    guardianPhone: "(555) 201-1104",
    guardianEmail: "jordan.ellis@example.com",
    createdAt: "2026-03-08",
    updatedAt: "2026-04-04",
  },
];

export const seedAttendance: AttendanceRecord[] = [
  {
    id: "a1",
    studentId: "s1",
    classId: "academy",
    attendanceDate: "2026-04-01",
    recordedBy: "Coach Alex",
    createdAt: "2026-04-01T16:05:00Z",
  },
  {
    id: "a2",
    studentId: "s1",
    classId: "academy",
    attendanceDate: "2026-04-03",
    recordedBy: "Coach Alex",
    createdAt: "2026-04-03T16:05:00Z",
  },
  {
    id: "a3",
    studentId: "s2",
    classId: "future-stars",
    attendanceDate: "2026-04-02",
    recordedBy: "Coach Jamie",
    createdAt: "2026-04-02T17:10:00Z",
  },
  {
    id: "a4",
    studentId: "s2",
    classId: "summer-camp",
    attendanceDate: "2026-04-04",
    recordedBy: "Coach Jamie",
    createdAt: "2026-04-04T17:10:00Z",
  },
  {
    id: "a5",
    studentId: "s3",
    classId: "academy",
    attendanceDate: "2026-04-01",
    recordedBy: "Coach Alex",
    createdAt: "2026-04-01T16:07:00Z",
  },
  {
    id: "a6",
    studentId: "s4",
    classId: "future-stars",
    attendanceDate: "2026-04-05",
    recordedBy: "Coach Jamie",
    createdAt: "2026-04-05T17:15:00Z",
  },
];

export const seedBillingCycle: BillingCycle = {
  id: "bc-april-a",
  label: "April Billing Cycle",
  startDate: "2026-04-01",
  endDate: "2026-04-15",
};

