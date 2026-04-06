import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { BillingSummaryItem } from "../types";

type SummaryCardProps = {
  item: BillingSummaryItem;
};

export function SummaryCard({ item }: SummaryCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.name}>{item.studentName}</Text>
        <Text style={styles.total}>{item.attendanceCount}</Text>
      </View>
      <Text style={styles.label}>Classes: {item.classes.join(", ")}</Text>
      <Text style={styles.caption}>Sessions attended in selected billing range</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#183a37",
    borderRadius: 18,
    padding: 16,
    gap: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  name: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "800",
  },
  total: {
    color: "#183a37",
    backgroundColor: "#f4c95d",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
    fontWeight: "900",
  },
  label: {
    color: "#d7e7df",
    fontSize: 14,
  },
  caption: {
    color: "#9bc0b1",
    fontSize: 13,
  },
});
