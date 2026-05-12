CREATE TABLE IF NOT EXISTS "CommunionMass" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "benchesCount" INTEGER NOT NULL DEFAULT 6,
  "seatsPerBench" INTEGER NOT NULL DEFAULT 4,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS "CommunionChild" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "fullName" TEXT NOT NULL,
  "benchNumber" INTEGER,
  "seatNumber" INTEGER,
  "massId" TEXT NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL,
  CONSTRAINT "CommunionChild_massId_fkey"
    FOREIGN KEY ("massId") REFERENCES "CommunionMass" ("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "CommunionChild_massId_idx" ON "CommunionChild" ("massId");
