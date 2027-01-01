const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");
const path = require("path");
module.exports = function openDatabase(source = process.env.DATABASE_PATH || path.join(__dirname, "campus.db")) {
  const db = new Database(source);
  if (!Buffer.isBuffer(source)) db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  if (Buffer.isBuffer(source)) return db;
  db.exec(`
  CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS slots(id INTEGER PRIMARY KEY, title TEXT NOT NULL, description TEXT DEFAULT '', slot_date TEXT NOT NULL, capacity INTEGER NOT NULL CHECK(capacity=1), available INTEGER NOT NULL CHECK(available IN (0,1)), created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS appointments(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), slot_id INTEGER NOT NULL REFERENCES slots(id), seats INTEGER NOT NULL CHECK(seats=1), status TEXT NOT NULL, created_at TEXT NOT NULL);
  `);

  // Do not replace existing accounts or reseed appointments on restart.
  const addUser = db.prepare("INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)");
  for (const [name, role] of [
    ["Student One", "student"],
    ["Staff One", "staff"],
  ]) {
    const email = role + "1@cui.edu";
    if (!db.prepare("SELECT id FROM users WHERE email=?").get(email)) {
      if (!process.env.EXAM_PASSWORD) throw new Error("Set EXAM_PASSWORD for the first API start.");
      addUser.run(name, email, bcrypt.hashSync(process.env.EXAM_PASSWORD, 10), role);
    }
  }

  if (!db.prepare("SELECT COUNT(*) n FROM slots").get().n) {
    const add = db.prepare(
      "INSERT INTO slots(title,description,slot_date,capacity,available,created_at) VALUES(?,?,?,?,?,?)",
    );
    // Schedule the sample catalogue relative to the first launch.
    const slots = [
  [
    "General Checkup",
    "Routine review with a campus clinician.",
    "09:00",
    1
  ],
  [
    "Dental Consultation",
    "Discuss dental concerns with the campus dentist.",
    "10:00",
    1
  ],
  [
    "Vision Screening",
    "Basic vision screening for students.",
    "11:00",
    1
  ],
  [
    "Physiotherapy Consultation",
    "Review mobility concerns with a physiotherapist.",
    "12:00",
    1
  ],
  [
    "Nutrition Consultation",
    "Discuss nutrition questions with the clinic team.",
    "13:00",
    1
  ],
  [
    "Follow-up Checkup",
    "Review results from a prior checkup.",
    "14:00",
    1
  ],
  [
    "Travel Health Consultation",
    "Discuss health questions before travel.",
    "09:00",
    1
  ],
  [
    "Wellness Checkup",
    "Schedule a preventive wellness visit.",
    "10:00",
    1
  ],
  [
    "Hearing Screening",
    "Basic hearing screening with the campus clinic.",
    "11:00",
    1
  ]
];
    slots.forEach(([title, description, time, seats], index) => {
      const date = new Date(Date.now() + (index + 1) * 3 * 86400000).toISOString().slice(0, 10);
      add.run(title, description, date + " " + time, seats, seats, new Date().toISOString());
    });
  }
  return db;
};
