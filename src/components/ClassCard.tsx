import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { TennisClass } from "../types";

type ClassCardProps = {
  classItem: TennisClass;
  studentCount: number;
  isSelected?: boolean;
  onPress?: () => void;
};

export function ClassCard({ classItem, studentCount, isSelected = false, onPress }: ClassCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        isSelected ? styles.cardSelected : undefined,
        pressed && onPress ? styles.cardPressed : undefined,
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.header}>
        <Text style={styles.name}>{classItem.name}</Text>
        <Text style={styles.badge}>{classItem.season}</Text>
      </View>
      <Text style={styles.meta}>{studentCount} students enrolled</Text>
      <Text style={styles.notes}>{classItem.notes}</Text>
      <Text style={styles.action}>Tap to take roll</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#efe2cf",
  },
  cardSelected: {
    borderColor: "#183a37",
    borderWidth: 2,
  },
  cardPressed: {
    opacity: 0.9,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: "800",
    color: "#102a2b",
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#f4c95d",
    color: "#17302e",
    fontWeight: "800",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
  },
  meta: {
    fontSize: 14,
    color: "#4f6669",
    fontWeight: "700",
  },
  notes: {
    fontSize: 14,
    color: "#355255",
    lineHeight: 20,
  },
  action: {
    marginTop: 2,
    color: "#1f5250",
    fontWeight: "800",
  },
});
