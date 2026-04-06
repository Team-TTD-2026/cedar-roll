export type TennisClass = {
  id: string;
  name: string;
  season: string;
  isActive: boolean;
  notes: string;
};

export type Student = {
  id: string;
  firstName: string;
  lastName: string;
  classIds: string[];
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  createdAt: string;
  updatedAt: string;
};

export type AttendanceRecord = {
  id: string;
  studentId: string;
  classId: string;
  attendanceDate: string;
  recordedBy: string;
  createdAt: string;
};

export type BillingCycle = {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
};

export type AppFilterState = {
  classId: string;
  lastNameQuery: string;
  startDate: string;
  endDate: string;
};

export type BillingSummaryItem = {
  studentId: string;
  studentName: string;
  classes: string[];
  attendanceCount: number;
};

export type GoogleDocsBackupDraft = {
  title: string;
  documentBody: string;
  requests: Array<{
    insertText: {
      endOfSegmentLocation: Record<string, never>;
      text: string;
    };
  }>;
  metadata: {
    generatedAt: string;
    classFilterLabel: string;
    dateRangeLabel: string;
    studentCount: number;
    attendanceRecordCount: number;
  };
};
