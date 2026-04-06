const fs = require("node:fs/promises");
const path = require("node:path");

const STUDENTS_FILE = path.join("/tmp", "cedar-roll-students.json");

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

function toLocalIsoDate(referenceDate = new Date()) {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, "0");
  const day = String(referenceDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function normalizeStudentInput(body) {
  const classIds = Array.isArray(body.classIds)
    ? body.classIds.map((id) => String(id).trim()).filter(Boolean)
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

function validateStudentInput(input) {
  if (!input.firstName || !input.lastName) return "firstName and lastName are required.";
  if (!Array.isArray(input.classIds) || input.classIds.length === 0)
    return "classIds must include at least one class id.";
  return null;
}

async function readStudents() {
  try {
    const raw = await fs.readFile(STUDENTS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : seedStudents;
  } catch {
    return seedStudents;
  }
}

async function writeStudents(students) {
  await fs.writeFile(STUDENTS_FILE, JSON.stringify(students, null, 2));
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "PUT, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method === "PUT") {
    const studentId = String(req.query.id ?? "").trim();
    const input = normalizeStudentInput(req.body ?? {});
    const error = validateStudentInput(input);
    if (error) {
      res.status(400).json({ error });
      return;
    }
    const students = await readStudents();
    const idx = students.findIndex((s) => s.id === studentId);
    if (idx === -1) {
      res.status(404).json({ error: "Student not found." });
      return;
    }
    const updated = { ...students[idx], ...input, updatedAt: toLocalIsoDate() };
    const next = [...students];
    next[idx] = updated;
    await writeStudents(next);
    res.status(200).json(updated);
    return;
  }

  res.status(405).json({ error: "Method not allowed" });
};
