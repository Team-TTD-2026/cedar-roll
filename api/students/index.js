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
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method === "GET") {
    const students = await readStudents();
    const sorted = [...students].sort((a, b) => {
      const byLast = String(a.lastName).localeCompare(String(b.lastName));
      return byLast !== 0 ? byLast : String(a.firstName).localeCompare(String(b.firstName));
    });
    res.status(200).json(sorted);
    return;
  }

  if (req.method === "POST") {
    const input = normalizeStudentInput(req.body ?? {});
    const error = validateStudentInput(input);
    if (error) {
      res.status(400).json({ error });
      return;
    }
    const students = await readStudents();
    const now = toLocalIsoDate();
    const created = {
      id: `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      ...input,
      createdAt: now,
      updatedAt: now,
    };
    await writeStudents([...students, created]);
    res.status(201).json(created);
    return;
  }

  res.status(405).json({ error: "Method not allowed" });
};
