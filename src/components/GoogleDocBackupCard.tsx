import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { GoogleDocsBackupDraft } from "../types";

type GoogleDocBackupCardProps = {
  draft: GoogleDocsBackupDraft;
};

export function GoogleDocBackupCard({ draft }: GoogleDocBackupCardProps) {
  const [isPreviewVisible, setIsPreviewVisible] = useState(false);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{draft.title}</Text>
      <Text style={styles.meta}>Generated {draft.metadata.generatedAt}</Text>
      <Text style={styles.meta}>Filter: {draft.metadata.classFilterLabel}</Text>
      <Text style={styles.meta}>Range: {draft.metadata.dateRangeLabel}</Text>
      <Text style={styles.meta}>
        Ready to send {draft.metadata.attendanceRecordCount} attendance records for{" "}
        {draft.metadata.studentCount} students.
      </Text>
      <Text style={styles.note}>
        This is the Google Docs backup payload preview. The app can already build the document body
        and request payload; the remaining step is wiring Google sign-in and the Docs API call.
      </Text>
      <Pressable style={styles.button} onPress={() => setIsPreviewVisible((value) => !value)}>
        <Text style={styles.buttonLabel}>
          {isPreviewVisible ? "Hide Backup Preview" : "Preview Backup Body"}
        </Text>
      </Pressable>
      {isPreviewVisible ? (
        <View style={styles.preview}>
          <Text style={styles.previewLabel}>Docs API request count: {draft.requests.length}</Text>
          <Text style={styles.previewBody}>{draft.documentBody}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fffdf8",
    borderRadius: 20,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: "#e4d8c8",
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#102a2b",
  },
  meta: {
    fontSize: 14,
    color: "#355255",
  },
  note: {
    fontSize: 14,
    lineHeight: 20,
    color: "#4d6166",
  },
  button: {
    alignSelf: "flex-start",
    backgroundColor: "#183a37",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  buttonLabel: {
    color: "#ffffff",
    fontWeight: "800",
  },
  preview: {
    backgroundColor: "#f2ede6",
    borderRadius: 16,
    padding: 12,
    gap: 10,
  },
  previewLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#102a2b",
  },
  previewBody: {
    fontSize: 13,
    lineHeight: 19,
    color: "#254144",
  },
});
