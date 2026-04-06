import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Student, TennisClass } from "../types";

type StudentCardProps = {
  student: Student;
  classes: TennisClass[];
  attendanceCount: number;
};

export function StudentCard({ student, classes, attendanceCount }: StudentCardProps) {
  const classNames = classes
    .filter((classItem) => student.classIds.includes(classItem.id))
    .map((classItem) => classItem.name)
    .join(", ");

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleGroup}>
          <Text style={styles.name}>
            {student.firstName} {student.lastName}
          </Text>
          <Text style={styles.classNames}>{classNames}</Text>
        </View>
        <Text style={styles.count}>{attendanceCount} visits</Text>
      </View>
      <Text style={styles.guardian}>Guardian: {student.guardianName}</Text>
      <Text style={styles.contact}>{student.guardianPhone}</Text>
      <Text style={styles.contact}>{student.guardianEmail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fffdf9",
    borderRadius: 18,
    padding: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: "#eadcca",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  titleGroup: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 17,
    fontWeight: "800",
    color: "#102a2b",
  },
  classNames: {
    color: "#496367",
    fontWeight: "700",
  },
  count: {
    alignSelf: "flex-start",
    backgroundColor: "#d7efe1",
    color: "#12492f",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
    fontWeight: "800",
  },
  guardian: {
    fontSize: 14,
    color: "#244447",
    fontWeight: "700",
  },
  contact: {
    fontSize: 14,
    color: "#4f6669",
  },
});

