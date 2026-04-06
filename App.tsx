import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { seedAttendance, seedBillingCycle, seedClasses, seedStudents } from "./src/data/seed";
import { FilterBar } from "./src/components/FilterBar";
import { AttendanceSheet } from "./src/components/AttendanceSheet";
import { ClassCard } from "./src/components/ClassCard";
import {
  createStudentInBackend,
  fetchStudentsFromBackend,
  updateStudentInBackend,
} from "./src/api/studentsApi";
import { filterStudentsByLastName } from "./src/utils/attendance";
import { AppFilterState, Student } from "./src/types";

const initialFilters: AppFilterState = {
  classId: "all",
  lastNameQuery: "",
  startDate: seedBillingCycle.startDate,
  endDate: seedBillingCycle.endDate,
};

const defaultAttendanceDate = getLocalIsoDate();

function getLocalIsoDate(referenceDate = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, "0");
  const day = String(referenceDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function buildAttendanceKey(classId: string, attendanceDate: string, studentId: string): string {
  return `${classId}:${attendanceDate}:${studentId}`;
}

type StudentFormValues = {
  firstName: string;
  lastName: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
};

function normalizeStudentFormValues(values: StudentFormValues): StudentFormValues {
  return {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    guardianName: values.guardianName.trim() || "Not provided",
    guardianPhone: values.guardianPhone.trim() || "Not provided",
    guardianEmail: values.guardianEmail.trim() || "not-provided@example.com",
  };
}

function buildLocalStudent(values: StudentFormValues, classId: string): Student {
  const now = getLocalIsoDate();

  return {
    id: `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    ...normalizeStudentFormValues(values),
    classIds: [classId],
    createdAt: now,
    updatedAt: now,
  };
}

export default function App() {
  const [filters, setFilters] = useState<AppFilterState>(initialFilters);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [attendanceDate, setAttendanceDate] = useState(defaultAttendanceDate);
  const [attendanceDraft, setAttendanceDraft] = useState<Record<string, boolean>>({});
  const [students, setStudents] = useState(seedStudents);
  const [storageStatus, setStorageStatus] = useState<"connecting" | "backend" | "local">("connecting");
  const [storageMessage, setStorageMessage] = useState("Connecting to backend storage...");

  useEffect(() => {
    if (filters.classId !== "all") {
      setSelectedClassId(filters.classId);
    }
  }, [filters.classId]);

  useEffect(() => {
    let isMounted = true;

    const loadStudents = async () => {
      try {
        const backendStudents = await fetchStudentsFromBackend();

        if (!isMounted) {
          return;
        }

        setStudents(backendStudents);
        setStorageStatus("backend");
        setStorageMessage(`Backend connected. ${backendStudents.length} players loaded.`);
      } catch {
        if (!isMounted) {
          return;
        }

        setStorageStatus("local");
        setStorageMessage("Backend unavailable. Using local in-memory data for now.");
      }
    };

    void loadStudents();

    return () => {
      isMounted = false;
    };
  }, []);

  const visibleClasses = useMemo(() => {
    if (filters.classId === "all") {
      return seedClasses;
    }

    return seedClasses.filter((classItem) => classItem.id === filters.classId);
  }, [filters.classId]);

  const selectedClass = useMemo(
    () => seedClasses.find((classItem) => classItem.id === selectedClassId) ?? null,
    [selectedClassId],
  );

  const studentMap = useMemo(
    () => new Map(students.map((student) => [student.id, student])),
    [students],
  );

  const recordedAttendanceKeys = useMemo(
    () =>
      new Set(
        seedAttendance.map((record) =>
          buildAttendanceKey(record.classId, record.attendanceDate, record.studentId),
        ),
      ),
    [],
  );

  const studentsForSelectedClass = useMemo(() => {
    if (!selectedClass) {
      return [];
    }

    const studentIds = new Set<string>();

    students.forEach((student) => {
      if (student.classIds.includes(selectedClass.id)) {
        studentIds.add(student.id);
      }
    });

    seedAttendance.forEach((record) => {
      if (record.classId === selectedClass.id) {
        studentIds.add(record.studentId);
      }
    });

    const classStudents = Array.from(studentIds)
      .map((studentId) => studentMap.get(studentId))
      .filter((student): student is Student => student !== undefined);

    return filterStudentsByLastName(classStudents, filters.lastNameQuery);
  }, [filters.lastNameQuery, selectedClass, studentMap, students]);

  const isStudentPresent = (studentId: string): boolean => {
    if (!selectedClass) {
      return false;
    }

    const attendanceKey = buildAttendanceKey(selectedClass.id, attendanceDate, studentId);
    const draftValue = attendanceDraft[attendanceKey];

    if (draftValue !== undefined) {
      return draftValue;
    }

    return recordedAttendanceKeys.has(attendanceKey);
  };

  const toggleStudentPresent = (studentId: string) => {
    if (!selectedClass) {
      return;
    }

    const attendanceKey = buildAttendanceKey(selectedClass.id, attendanceDate, studentId);

    setAttendanceDraft((previous) => ({
      ...previous,
      [attendanceKey]: !(previous[attendanceKey] ?? recordedAttendanceKeys.has(attendanceKey)),
    }));
  };

  const presentCount = useMemo(
    () =>
      studentsForSelectedClass.reduce(
        (count, student) => count + (isStudentPresent(student.id) ? 1 : 0),
        0,
      ),
    [attendanceDate, attendanceDraft, studentsForSelectedClass, selectedClass],
  );

  const addStudentToSelectedClass = async ({
    firstName,
    lastName,
    guardianName,
    guardianPhone,
    guardianEmail,
  }: StudentFormValues) => {
    if (!selectedClass) {
      return;
    }

    const normalizedValues = normalizeStudentFormValues({
      firstName,
      lastName,
      guardianName,
      guardianPhone,
      guardianEmail,
    });

    try {
      const createdStudent = await createStudentInBackend({
        ...normalizedValues,
        classIds: [selectedClass.id],
      });

      setStudents((previous) => [...previous, createdStudent]);
      setStorageStatus("backend");
      setStorageMessage("Saved to backend storage.");
    } catch {
      setStudents((previous) => [...previous, buildLocalStudent(normalizedValues, selectedClass.id)]);
      setStorageStatus("local");
      setStorageMessage("Could not reach backend. Saved locally for this session.");
    }
  };

  const updateStudent = async ({
    id,
    firstName,
    lastName,
    guardianName,
    guardianPhone,
    guardianEmail,
  }: StudentFormValues & { id: string }) => {
    const normalizedValues = normalizeStudentFormValues({
      firstName,
      lastName,
      guardianName,
      guardianPhone,
      guardianEmail,
    });

    const currentStudent = students.find((student) => student.id === id);
    const classIds = currentStudent?.classIds ?? (selectedClass ? [selectedClass.id] : []);

    try {
      const updatedStudent = await updateStudentInBackend(id, {
        ...normalizedValues,
        classIds,
      });

      setStudents((previous) =>
        previous.map((student) => (student.id === id ? updatedStudent : student)),
      );
      setStorageStatus("backend");
      setStorageMessage("Player update saved to backend.");
    } catch {
      const now = getLocalIsoDate();

      setStudents((previous) =>
        previous.map((student) =>
          student.id === id
            ? {
                ...student,
                ...normalizedValues,
                updatedAt: now,
              }
            : student,
        ),
      );
      setStorageStatus("local");
      setStorageMessage("Could not reach backend. Update saved locally for this session.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.kicker}>Mobile Attendance</Text>
          <Text style={styles.title}>Tennis Class Roll Tracker</Text>
          <Text style={styles.subtitle}>
            Pick a class, open today's sheet, and check off kids as they arrive.
          </Text>
          <Text style={styles.storageStatus}>
            Storage: {storageStatus === "backend" ? "Backend" : storageStatus === "local" ? "Local only" : "Connecting"}.
          </Text>
          <Text style={styles.storageNote}>{storageMessage}</Text>
        </View>

        <FilterBar classes={seedClasses} filters={filters} onChange={setFilters} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Classes</Text>
          {visibleClasses.map((classItem) => (
            <ClassCard
              key={classItem.id}
              classItem={classItem}
              isSelected={selectedClassId === classItem.id}
              onPress={() => setSelectedClassId(classItem.id)}
              studentCount={students.filter((student) => student.classIds.includes(classItem.id)).length}
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Attendance Sheet</Text>
          {selectedClass ? (
            <AttendanceSheet
              classItem={selectedClass}
              attendanceDate={attendanceDate}
              onDateChange={setAttendanceDate}
              students={studentsForSelectedClass}
              presentCount={presentCount}
              isStudentPresent={isStudentPresent}
              onToggleStudent={toggleStudentPresent}
              onAddStudent={addStudentToSelectedClass}
              onUpdateStudent={updateStudent}
            />
          ) : (
            <Text style={styles.helperText}>
              Select a class above to open its attendance sheet.
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4efe6",
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 20,
  },
  hero: {
    backgroundColor: "#183a37",
    borderRadius: 24,
    padding: 20,
    gap: 10,
  },
  kicker: {
    color: "#f4c95d",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
  },
  subtitle: {
    color: "#d9e6de",
    fontSize: 15,
    lineHeight: 22,
  },
  storageStatus: {
    color: "#f4c95d",
    fontWeight: "800",
    marginTop: 2,
  },
  storageNote: {
    color: "#d9e6de",
    fontSize: 13,
    lineHeight: 18,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#102a2b",
  },
  helperText: {
    color: "#4f6669",
    fontWeight: "600",
  },
});
