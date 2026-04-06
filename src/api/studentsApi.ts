import { Student } from "../types";

export type StudentUpsertInput = {
  firstName: string;
  lastName: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  classIds: string[];
};

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "";

async function parseJsonResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const details = await response.text();
    throw new Error(details || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchStudentsFromBackend(): Promise<Student[]> {
  const response = await fetch(`${API_BASE_URL}/students`);
  return parseJsonResponse<Student[]>(response);
}

export async function createStudentInBackend(input: StudentUpsertInput): Promise<Student> {
  const response = await fetch(`${API_BASE_URL}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  return parseJsonResponse<Student>(response);
}

export async function updateStudentInBackend(
  id: string,
  input: StudentUpsertInput,
): Promise<Student> {
  const response = await fetch(`${API_BASE_URL}/students/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  return parseJsonResponse<Student>(response);
}
