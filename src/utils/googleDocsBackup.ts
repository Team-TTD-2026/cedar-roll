import {
  AppFilterState,
  AttendanceRecord,
  BillingSummaryItem,
  GoogleDocsBackupDraft,
  Student,
  TennisClass,
} from "../types";

type BuildBackupDraftParams = {
  filters: AppFilterState;
  classes: TennisClass[];
  students: Student[];
  attendance: AttendanceRecord[];
  summary: BillingSummaryItem[];
};

function getClassFilterLabel(classes: TennisClass[], classId: string): string {
  if (classId === "all") {
    return "All Classes";
  }

  return classes.find((classItem) => classItem.id === classId)?.name ?? classId;
}

export function buildGoogleDocsBackupDraft({
  filters,
  classes,
  students,
  attendance,
  summary,
}: BuildBackupDraftParams): GoogleDocsBackupDraft {
  const generatedAt = new Date().toISOString();
  const classFilterLabel = getClassFilterLabel(classes, filters.classId);
  const dateRangeLabel = `${filters.startDate} to ${filters.endDate}`;

  const bodyLines = [
    "Tennis Attendance Backup",
    "",
    `Generated: ${generatedAt}`,
    `Class filter: ${classFilterLabel}`,
    `Date range: ${dateRangeLabel}`,
    `Student count: ${students.length}`,
    `Attendance records: ${attendance.length}`,
    "",
    "Billing Summary",
    ...summary.map(
      (item) =>
        `- ${item.studentName} | Classes: ${item.classes.join(", ")} | Sessions attended: ${item.attendanceCount}`,
    ),
    "",
    "Attendance Records",
    ...attendance.map((record) => {
      const student = students.find((entry) => entry.id === record.studentId);
      const classItem = classes.find((entry) => entry.id === record.classId);
      const studentName = student ? `${student.firstName} ${student.lastName}` : record.studentId;
      const className = classItem?.name ?? record.classId;

      return `- ${record.attendanceDate} | ${studentName} | ${className} | Recorded by ${record.recordedBy}`;
    }),
  ];

  const documentBody = bodyLines.join("\n");
  const title = `Attendance Backup ${filters.startDate} to ${filters.endDate}`;

  return {
    title,
    documentBody,
    requests: [
      {
        insertText: {
          endOfSegmentLocation: {},
          text: documentBody,
        },
      },
    ],
    metadata: {
      generatedAt,
      classFilterLabel,
      dateRangeLabel,
      studentCount: students.length,
      attendanceRecordCount: attendance.length,
    },
  };
}

