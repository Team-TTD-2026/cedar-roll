import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Student, TennisClass } from "../types";
import { DatePickerField } from "./DatePickerField";

type StudentFormPayload = {
  firstName: string;
  lastName: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
};

type AttendanceSheetProps = {
  classItem: TennisClass;
  attendanceDate: string;
  onDateChange: (nextDate: string) => void;
  students: Student[];
  presentCount: number;
  isStudentPresent: (studentId: string) => boolean;
  onToggleStudent: (studentId: string) => void;
  onAddStudent: (student: StudentFormPayload) => void;
  onUpdateStudent: (student: StudentFormPayload & { id: string }) => void;
};

export function AttendanceSheet({
  classItem,
  attendanceDate,
  onDateChange,
  students,
  presentCount,
  isStudentPresent,
  onToggleStudent,
  onAddStudent,
  onUpdateStudent,
}: AttendanceSheetProps) {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [guardianEmail, setGuardianEmail] = useState("");
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [editFirstName, setEditFirstName] = useState("");
  const [editLastName, setEditLastName] = useState("");
  const [editGuardianName, setEditGuardianName] = useState("");
  const [editGuardianPhone, setEditGuardianPhone] = useState("");
  const [editGuardianEmail, setEditGuardianEmail] = useState("");

  const canAddStudent = firstName.trim().length > 0 && lastName.trim().length > 0;
  const canSaveEdit = editFirstName.trim().length > 0 && editLastName.trim().length > 0;

  const resetAddForm = () => {
    setFirstName("");
    setLastName("");
    setGuardianName("");
    setGuardianPhone("");
    setGuardianEmail("");
  };

  const resetEditForm = () => {
    setEditingStudentId(null);
    setEditFirstName("");
    setEditLastName("");
    setEditGuardianName("");
    setEditGuardianPhone("");
    setEditGuardianEmail("");
  };

  const handleAddStudent = () => {
    if (!canAddStudent) {
      return;
    }

    onAddStudent({
      firstName,
      lastName,
      guardianName,
      guardianPhone,
      guardianEmail,
    });

    resetAddForm();
    setIsFormVisible(false);
  };

  const startEditingStudent = (student: Student) => {
    setEditingStudentId(student.id);
    setEditFirstName(student.firstName);
    setEditLastName(student.lastName);
    setEditGuardianName(student.guardianName === "Not provided" ? "" : student.guardianName);
    setEditGuardianPhone(student.guardianPhone === "Not provided" ? "" : student.guardianPhone);
    setEditGuardianEmail(student.guardianEmail === "not-provided@example.com" ? "" : student.guardianEmail);
  };

  const saveEditedStudent = () => {
    if (!editingStudentId || !canSaveEdit) {
      return;
    }

    onUpdateStudent({
      id: editingStudentId,
      firstName: editFirstName,
      lastName: editLastName,
      guardianName: editGuardianName,
      guardianPhone: editGuardianPhone,
      guardianEmail: editGuardianEmail,
    });

    resetEditForm();
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{classItem.name} Attendance</Text>
        <Text style={styles.summary}>
          {presentCount}/{students.length} present
        </Text>
      </View>

      <DatePickerField
        label="Attendance date"
        value={attendanceDate}
        onChange={onDateChange}
      />

      <View style={styles.addStudentPanel}>
        <Pressable style={styles.addButton} onPress={() => setIsFormVisible((previous) => !previous)}>
          <Text style={styles.addButtonText}>
            {isFormVisible ? "Cancel" : "Add New Player to This Class"}
          </Text>
        </Pressable>

        {isFormVisible ? (
          <View style={styles.form}>
            <TextInput
              style={styles.formInput}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="First name *"
              placeholderTextColor="#6a7b7f"
            />
            <TextInput
              style={styles.formInput}
              value={lastName}
              onChangeText={setLastName}
              placeholder="Last name *"
              placeholderTextColor="#6a7b7f"
            />
            <TextInput
              style={styles.formInput}
              value={guardianName}
              onChangeText={setGuardianName}
              placeholder="Guardian name (optional)"
              placeholderTextColor="#6a7b7f"
            />
            <TextInput
              style={styles.formInput}
              value={guardianPhone}
              onChangeText={setGuardianPhone}
              placeholder="Guardian phone (optional)"
              placeholderTextColor="#6a7b7f"
            />
            <TextInput
              style={styles.formInput}
              value={guardianEmail}
              onChangeText={setGuardianEmail}
              placeholder="Guardian email (optional)"
              placeholderTextColor="#6a7b7f"
              autoCapitalize="none"
            />
            <Pressable
              style={[styles.submitButton, !canAddStudent ? styles.submitButtonDisabled : undefined]}
              onPress={handleAddStudent}
              disabled={!canAddStudent}
            >
              <Text style={styles.submitButtonText}>Save Player to Roll</Text>
            </Pressable>
          </View>
        ) : null}
      </View>

      {students.length === 0 ? (
        <Text style={styles.empty}>No students found for this class and filter.</Text>
      ) : (
        <View style={styles.list}>
          {students.map((student) => {
            const isPresent = isStudentPresent(student.id);

            return (
              <View key={student.id} style={styles.rowCard}>
                <View style={styles.row}>
                  <Pressable style={styles.rowMain} onPress={() => onToggleStudent(student.id)}>
                    <View style={[styles.checkbox, isPresent ? styles.checkboxChecked : undefined]}>
                      {isPresent ? <Text style={styles.checkmark}>✓</Text> : null}
                    </View>
                    <View style={styles.studentInfo}>
                      <Text style={styles.studentName}>
                        {student.firstName} {student.lastName}
                      </Text>
                      <Text style={styles.guardian}>Guardian: {student.guardianName}</Text>
                    </View>
                  </Pressable>
                  <Pressable style={styles.editButton} onPress={() => startEditingStudent(student)}>
                    <Text style={styles.editButtonText}>Edit</Text>
                  </Pressable>
                </View>

                {editingStudentId === student.id ? (
                  <View style={styles.form}>
                    <Text style={styles.editTitle}>Edit Player</Text>
                    <TextInput
                      style={styles.formInput}
                      value={editFirstName}
                      onChangeText={setEditFirstName}
                      placeholder="First name *"
                      placeholderTextColor="#6a7b7f"
                    />
                    <TextInput
                      style={styles.formInput}
                      value={editLastName}
                      onChangeText={setEditLastName}
                      placeholder="Last name *"
                      placeholderTextColor="#6a7b7f"
                    />
                    <TextInput
                      style={styles.formInput}
                      value={editGuardianName}
                      onChangeText={setEditGuardianName}
                      placeholder="Guardian name (optional)"
                      placeholderTextColor="#6a7b7f"
                    />
                    <TextInput
                      style={styles.formInput}
                      value={editGuardianPhone}
                      onChangeText={setEditGuardianPhone}
                      placeholder="Guardian phone (optional)"
                      placeholderTextColor="#6a7b7f"
                    />
                    <TextInput
                      style={styles.formInput}
                      value={editGuardianEmail}
                      onChangeText={setEditGuardianEmail}
                      placeholder="Guardian email (optional)"
                      placeholderTextColor="#6a7b7f"
                      autoCapitalize="none"
                    />
                    <View style={styles.editActionRow}>
                      <Pressable
                        style={[styles.submitButton, !canSaveEdit ? styles.submitButtonDisabled : undefined]}
                        onPress={saveEditedStudent}
                        disabled={!canSaveEdit}
                      >
                        <Text style={styles.submitButtonText}>Save Changes</Text>
                      </Pressable>
                      <Pressable style={styles.cancelButton} onPress={resetEditForm}>
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                      </Pressable>
                    </View>
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fffdf8",
    borderRadius: 20,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: "#e4d8c8",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#102a2b",
    flex: 1,
  },
  summary: {
    fontWeight: "700",
    color: "#1f4f4d",
  },
  addStudentPanel: {
    gap: 10,
  },
  addButton: {
    backgroundColor: "#183a37",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: "center",
  },
  addButtonText: {
    color: "#ffffff",
    fontWeight: "800",
  },
  form: {
    gap: 8,
  },
  formInput: {
    backgroundColor: "#f3eee7",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#102a2b",
  },
  submitButton: {
    backgroundColor: "#205651",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: "center",
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: "#ffffff",
    fontWeight: "800",
  },
  empty: {
    color: "#4f6669",
    fontWeight: "600",
  },
  list: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  rowCard: {
    borderRadius: 14,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#eadcca",
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  rowMain: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#9cb2b0",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  checkboxChecked: {
    backgroundColor: "#183a37",
    borderColor: "#183a37",
  },
  checkmark: {
    color: "#ffffff",
    fontWeight: "900",
    fontSize: 14,
  },
  studentInfo: {
    flex: 1,
    gap: 2,
  },
  studentName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#102a2b",
  },
  guardian: {
    color: "#4f6669",
    fontSize: 13,
  },
  editButton: {
    alignSelf: "flex-start",
    backgroundColor: "#d7efe1",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  editButtonText: {
    color: "#12492f",
    fontWeight: "800",
  },
  editTitle: {
    fontWeight: "800",
    color: "#1f3b3d",
  },
  editActionRow: {
    flexDirection: "row",
    gap: 8,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#ece6dc",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#355255",
    fontWeight: "800",
  },
});
