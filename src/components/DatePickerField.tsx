import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CalendarList, DateData } from "react-native-calendars";

type DatePickerFieldProps = {
  label: string;
  value: string;
  onChange: (nextDate: string) => void;
};

function getLocalIsoDate(referenceDate = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, "0");
  const day = String(referenceDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function DatePickerField({ label, value, onChange }: DatePickerFieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedDate = useMemo(
    () => (isIsoDate(value) ? value : getLocalIsoDate()),
    [value],
  );
  const currentMonth = `${selectedDate.slice(0, 7)}-01`;

  const markedDates = useMemo(
    () => ({
      [selectedDate]: {
        selected: true,
        selectedColor: "#183a37",
      },
    }),
    [selectedDate],
  );

  const handleSelectDate = (day: DateData) => {
    onChange(day.dateString);
    setIsOpen(false);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.field} onPress={() => setIsOpen((previous) => !previous)}>
        <Text style={styles.value}>{selectedDate}</Text>
        <Text style={styles.hint}>Open calendar</Text>
      </Pressable>

      {isOpen ? (
        <View style={styles.calendarCard}>
          <CalendarList
            current={currentMonth}
            horizontal
            pagingEnabled
            pastScrollRange={24}
            futureScrollRange={24}
            onDayPress={handleSelectDate}
            markedDates={markedDates}
            theme={{
              textMonthFontWeight: "700",
              textDayHeaderFontWeight: "700",
              todayTextColor: "#12492f",
              arrowColor: "#183a37",
            }}
          />
          <Pressable style={styles.closeButton} onPress={() => setIsOpen(false)}>
            <Text style={styles.closeButtonText}>Done</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#355255",
  },
  field: {
    backgroundColor: "#f3eee7",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  value: {
    fontSize: 15,
    color: "#102a2b",
    fontWeight: "700",
  },
  hint: {
    fontSize: 12,
    color: "#5f7376",
    fontWeight: "700",
  },
  calendarCard: {
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#e4d8c8",
    backgroundColor: "#ffffff",
  },
  closeButton: {
    alignSelf: "flex-end",
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  closeButtonText: {
    color: "#183a37",
    fontWeight: "800",
  },
});
