import { AppFilterState, AttendanceRecord, BillingSummaryItem, Student, TennisClass } from "../types";

type BillingSummaryParams = {
  attendance: AttendanceRecord[];
  students: Student[];
  classes: TennisClass[];
};

export function filterStudentsByLastName(students: Student[], query: string): Student[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [...students].sort((a, b) => a.lastName.localeCompare(b.lastName));
  }

  return students
    .filter((student) => student.lastName.toLowerCase().includes(normalizedQuery))
    .sort((a, b) => a.lastName.localeCompare(b.lastName));
}

export function filterAttendanceRecords(
  attendance: AttendanceRecord[],
  filters: AppFilterState,
): AttendanceRecord[] {
  return attendance.filter((record) => {
    const matchesClass = filters.classId === "all" || record.classId === filters.classId;
    const matchesStart = record.attendanceDate >= filters.startDate;
    const matchesEnd = record.attendanceDate <= filters.endDate;

    return matchesClass && matchesStart && matchesEnd;
  });
}

export function buildBillingSummary({
  attendance,
  students,
  classes,
}: BillingSummaryParams): BillingSummaryItem[] {
  const classMap = new Map(classes.map((classItem) => [classItem.id, classItem.name]));

  return students.map((student) => ({
    studentId: student.id,
    studentName: `${student.firstName} ${student.lastName}`,
    classes: student.classIds.map((classId) => classMap.get(classId) ?? classId),
    attendanceCount: attendance.filter((record) => record.studentId === student.id).length,
  }));
}

