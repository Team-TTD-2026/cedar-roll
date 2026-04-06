import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { AppFilterState, TennisClass } from "../types";
import { DatePickerField } from "./DatePickerField";

type FilterBarProps = {
  classes: TennisClass[];
  filters: AppFilterState;
  onChange: (next: AppFilterState) => void;
};

export function FilterBar({ classes, filters, onChange }: FilterBarProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Filters</Text>
      <TextInput
        placeholder="Search by last name"
        placeholderTextColor="#6a7b7f"
        style={styles.input}
        value={filters.lastNameQuery}
        onChangeText={(lastNameQuery) => onChange({ ...filters, lastNameQuery })}
      />
      <DatePickerField
        label="Start date"
        value={filters.startDate}
        onChange={(startDate) => onChange({ ...filters, startDate })}
      />
      <DatePickerField
        label="End date"
        value={filters.endDate}
        onChange={(endDate) => onChange({ ...filters, endDate })}
      />
      <View style={styles.chips}>
        <Text
          style={[styles.chip, filters.classId === "all" ? styles.chipActive : undefined]}
          onPress={() => onChange({ ...filters, classId: "all" })}
        >
          All Classes
        </Text>
        {classes.map((classItem) => (
          <Text
            key={classItem.id}
            style={[styles.chip, filters.classId === classItem.id ? styles.chipActive : undefined]}
            onPress={() => onChange({ ...filters, classId: classItem.id })}
          >
            {classItem.name}
          </Text>
        ))}
      </View>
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
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#102a2b",
  },
  input: {
    backgroundColor: "#f3eee7",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#102a2b",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#e8efe8",
    color: "#1f3b3d",
    overflow: "hidden",
    fontWeight: "700",
  },
  chipActive: {
    backgroundColor: "#183a37",
    color: "#ffffff",
  },
});
