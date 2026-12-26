export const createTables = `
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    pronouns TEXT NOT NULL,
    email TEXT NOT NULL,
    homeState TEXT NOT NULL,
    currentStatus TEXT NOT NULL,
    college TEXT NOT NULL,
    degree TEXT NOT NULL,
    graduation TEXT,
    gpaStudent REAL,
    gpaOfficial REAL,
    mcatDate TEXT,
    mcatStudent INTEGER,
    mcatOfficial INTEGER,
    mcatNote TEXT,
    clinicalHours TEXT,
    researchHours TEXT,
    volunteerHours TEXT,
    experienceNotes TEXT,
    ownWords TEXT,
    stage TEXT NOT NULL,
    startYear INTEGER NOT NULL,
    goal TEXT NOT NULL,
    appliedBefore TEXT,
    interests TEXT NOT NULL,
    detailsUpdatedOn TEXT NOT NULL,
    lastReminderOn TEXT,
    reviewedOn TEXT
  ) STRICT;

  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    studentId INTEGER NOT NULL REFERENCES students (id),
    title TEXT NOT NULL,
    kind TEXT NOT NULL,
    dueOn TEXT,
    waitingOn TEXT NOT NULL,
    note TEXT,
    doneOn TEXT
  ) STRICT;

  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY,
    studentId INTEGER NOT NULL REFERENCES students (id),
    startsAt TEXT NOT NULL,
    type TEXT NOT NULL,
    status TEXT NOT NULL,
    notes TEXT
  ) STRICT;

  CREATE TABLE IF NOT EXISTS schools (
    id INTEGER PRIMARY KEY,
    studentId INTEGER NOT NULL REFERENCES students (id),
    name TEXT NOT NULL,
    status TEXT NOT NULL,
    interviewOn TEXT,
    note TEXT
  ) STRICT;

  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY,
    studentId INTEGER NOT NULL REFERENCES students (id),
    writtenOn TEXT NOT NULL,
    text TEXT NOT NULL
  ) STRICT;

  CREATE TABLE IF NOT EXISTS emails (
    id INTEGER PRIMARY KEY,
    studentId INTEGER NOT NULL REFERENCES students (id),
    writtenOn TEXT NOT NULL,
    subject TEXT NOT NULL,
    text TEXT NOT NULL
  ) STRICT;

  CREATE TABLE IF NOT EXISTS statements (
    studentId INTEGER PRIMARY KEY REFERENCES students (id),
    draft INTEGER NOT NULL,
    status TEXT NOT NULL,
    text TEXT,
    feedback TEXT
  ) STRICT;

  CREATE TABLE IF NOT EXISTS activities (
    id INTEGER PRIMARY KEY,
    studentId INTEGER NOT NULL REFERENCES students (id),
    title TEXT NOT NULL,
    status TEXT NOT NULL,
    isMostMeaningful INTEGER NOT NULL,
    text TEXT,
    feedback TEXT
  ) STRICT;
`;
