const express = require("express");
const cors = require("cors");
const fs = require("node:fs/promises");
const path = require("node:path");

const PORT = Number(process.env.PORT || 4000);
const DATA_DIR = path.join(__dirname, "data");
const STUDENTS_FILE = path.join(DATA_DIR, "students.json");

const seedStudents = [
  {
    id: "s1",
    firstName: "Ava",
    lastName: "Barnes",
    classIds: ["academy"],
    guardianName: "Carla Barnes",
    guardianPhone: "(555) 201-1101",
    guardianEmail: "carla.barnes@example.com",
    createdAt: "2026-03-01",
    updatedAt: "2026-04-01",
  },
  {
    id: "s2",
    firstName: "Liam",
    lastName: "Chen",
    classIds: ["future-stars", "summer-camp"],
    guardianName: "Min Chen",
    guardianPhone: "(555) 201-1102",
    guardianEmail: "min.chen@example.com",
    createdAt: "2026-03-02",
    updatedAt: "2026-04-02",
  },
  {
    id: "s3",
    firstName: "Noah",
    lastName: "Diaz",
    classIds: ["academy"],
    guardianName: "Elena Diaz",
    guardianPhone: "(555) 201-1103",
    guardianEmail: "elena.diaz@example.com",
    createdAt: "2026-03-05",
    updatedAt: "2026-04-03",
  },
  {
    id: "s4",
    firstName: "Mia",
    lastName: "Ellis",
    classIds: ["future-stars"],
    guardianName: "Jordan Ellis",
    guardianPhone: "(555) 201-1104",
    guardianEmail: "jordan.ellis@example.com",
    createdAt: "2026-03-08",
    updatedAt: "2026-04-04",
  },
];

const app = express();
app.use(cors());
app.use(express.json());

function toLocalIsoDate(referenceDate = new Date()) {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, "0");
  const day = String(referenceDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function normalizeStudentInput(body) {
  const classIds = Array.isArray(body.classIds)
    ? body.classIds
        .map((classId) => String(classId).trim())
        .filter(Boolean)
    : [];

  return {
    firstName: String(body.firstName ?? "").trim(),
    lastName: String(body.lastName ?? "").trim(),
    guardianName: String(body.guardianName ?? "").trim() || "Not provided",
    guardianPhone: String(body.guardianPhone ?? "").trim() || "Not provided",
    guardianEmail:
      String(body.guardianEmail ?? "").trim().toLowerCase() || "not-provided@example.com",
    classIds,
  };
}

function validateStudentInput(studentInput) {
  if (!studentInput.firstName || !studentInput.lastName) {
    return "firstName and lastName are required.";
  }

  if (!Array.isArray(studentInput.classIds) || studentInput.classIds.length === 0) {
    return "classIds must include at least one class id.";
  }

  return null;
}

async function ensureStorageFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  try {
    await fs.access(STUDENTS_FILE);
  } catch {
    await fs.writeFile(STUDENTS_FILE, JSON.stringify(seedStudents, null, 2));
  }
}

async function readStudents() {
  await ensureStorageFile();
  const raw = await fs.readFile(STUDENTS_FILE, "utf8");

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

let writeQueue = Promise.resolve();

function writeStudents(students) {
  writeQueue = writeQueue.then(() =>
    fs.writeFile(STUDENTS_FILE, JSON.stringify(students, null, 2)),
  );
  return writeQueue;
}

app.get("/health", (_request, response) => {
  response.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.get("/students", async (_request, response) => {
  const students = await readStudents();
  const sortedStudents = [...students].sort((a, b) => {
    const byLast = String(a.lastName).localeCompare(String(b.lastName));
    return byLast !== 0 ? byLast : String(a.firstName).localeCompare(String(b.firstName));
  });

  response.json(sortedStudents);
});

app.post("/students", async (request, response) => {
  const normalizedInput = normalizeStudentInput(request.body ?? {});
  const validationError = validateStudentInput(normalizedInput);

  if (validationError) {
    response.status(400).json({ error: validationError });
    return;
  }

  const students = await readStudents();
  const now = toLocalIsoDate();
  const createdStudent = {
    id: `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    ...normalizedInput,
    createdAt: now,
    updatedAt: now,
  };

  await writeStudents([...students, createdStudent]);
  response.status(201).json(createdStudent);
});

app.put("/students/:id", async (request, response) => {
  const studentId = String(request.params.id ?? "").trim();
  const normalizedInput = normalizeStudentInput(request.body ?? {});
  const validationError = validateStudentInput(normalizedInput);

  if (validationError) {
    response.status(400).json({ error: validationError });
    return;
  }

  const students = await readStudents();
  const studentIndex = students.findIndex((student) => student.id === studentId);

  if (studentIndex === -1) {
    response.status(404).json({ error: "Student not found." });
    return;
  }

  const updatedStudent = {
    ...students[studentIndex],
    ...normalizedInput,
    updatedAt: toLocalIsoDate(),
  };

  const nextStudents = [...students];
  nextStudents[studentIndex] = updatedStudent;

  await writeStudents(nextStudents);
  response.json(updatedStudent);
});

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ error: "Internal server error." });
});

ensureStorageFile()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend API running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Unable to initialize backend storage:", error);
    process.exit(1);
  });
