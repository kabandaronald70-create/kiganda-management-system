-- CreateTable
CREATE TABLE "AcademicYear" (
    "id" SERIAL NOT NULL,
    "year" INTEGER NOT NULL,
    "startDate" DATE NOT NULL,
    "endDate" DATE NOT NULL,
    "isCurrent" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AcademicYear_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AcademicTerm" (
    "id" SERIAL NOT NULL,
    "academicYearId" INTEGER NOT NULL,
    "termNumber" INTEGER NOT NULL,
    "startDate" DATE NOT NULL,
    "endDate" DATE NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AcademicTerm_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AcademicCalendarAudit" (
    "id" SERIAL NOT NULL,
    "actorId" INTEGER NOT NULL,
    "action" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" INTEGER NOT NULL,
    "oldValues" JSONB,
    "newValues" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AcademicCalendarAudit_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AcademicYear_year_key" ON "AcademicYear"("year");

-- CreateIndex
CREATE INDEX "AcademicYear_isCurrent_idx" ON "AcademicYear"("isCurrent");

-- CreateIndex
CREATE INDEX "AcademicTerm_academicYearId_startDate_endDate_idx" ON "AcademicTerm"("academicYearId", "startDate", "endDate");

-- CreateIndex
CREATE INDEX "AcademicTerm_isActive_idx" ON "AcademicTerm"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "AcademicTerm_academicYearId_termNumber_key" ON "AcademicTerm"("academicYearId", "termNumber");

-- CreateIndex
CREATE INDEX "AcademicCalendarAudit_actorId_createdAt_idx" ON "AcademicCalendarAudit"("actorId", "createdAt");

-- CreateIndex
CREATE INDEX "AcademicCalendarAudit_entityType_entityId_idx" ON "AcademicCalendarAudit"("entityType", "entityId");

-- AddForeignKey
ALTER TABLE "AcademicTerm" ADD CONSTRAINT "AcademicTerm_academicYearId_fkey" FOREIGN KEY ("academicYearId") REFERENCES "AcademicYear"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AcademicCalendarAudit" ADD CONSTRAINT "AcademicCalendarAudit_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Academic calendar integrity constraints.

-- Only one academic year may be current.
CREATE UNIQUE INDEX "AcademicYear_isCurrent_single_true"
ON "AcademicYear" ("isCurrent")
WHERE "isCurrent" = TRUE;

-- Only one term may be active.
CREATE UNIQUE INDEX "AcademicTerm_isActive_single_true"
ON "AcademicTerm" ("isActive")
WHERE "isActive" = TRUE;

-- Valid calendar date ranges.
ALTER TABLE "AcademicYear"
ADD CONSTRAINT "AcademicYear_valid_date_range"
CHECK ("startDate" <= "endDate");

ALTER TABLE "AcademicTerm"
ADD CONSTRAINT "AcademicTerm_valid_term_number"
CHECK ("termNumber" BETWEEN 1 AND 3);

ALTER TABLE "AcademicTerm"
ADD CONSTRAINT "AcademicTerm_valid_date_range"
CHECK ("startDate" <= "endDate");

-- Prevent overlapping academic years.
CREATE OR REPLACE FUNCTION prevent_academic_year_overlap()
RETURNS TRIGGER AS $$
BEGIN
    PERFORM pg_advisory_xact_lock(741852963);

    IF EXISTS (
        SELECT 1
        FROM "AcademicYear" existing
        WHERE existing."id" <> COALESCE(NEW."id", -1)
          AND daterange(existing."startDate", existing."endDate", '[]')
              && daterange(NEW."startDate", NEW."endDate", '[]')
    ) THEN
        RAISE EXCEPTION 'Academic year dates cannot overlap another academic year.';
    END IF;

    IF EXISTS (
        SELECT 1
        FROM "AcademicTerm" term
        WHERE term."academicYearId" = NEW."id"
          AND (
              term."startDate" < NEW."startDate"
              OR term."endDate" > NEW."endDate"
          )
    ) THEN
        RAISE EXCEPTION 'Academic year dates must contain all its terms.';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "AcademicYear_prevent_overlap"
BEFORE INSERT OR UPDATE OF "startDate", "endDate"
ON "AcademicYear"
FOR EACH ROW
EXECUTE FUNCTION prevent_academic_year_overlap();

-- Prevent overlapping terms within the same academic year.
-- Every term must fall within its parent academic year.
CREATE OR REPLACE FUNCTION validate_academic_term_calendar()
RETURNS TRIGGER AS $$
DECLARE
    parent_start DATE;
    parent_end DATE;
    parent_current BOOLEAN;
BEGIN
    PERFORM pg_advisory_xact_lock(741852963);

    SELECT "startDate", "endDate", "isCurrent"
    INTO parent_start, parent_end, parent_current
    FROM "AcademicYear"
    WHERE "id" = NEW."academicYearId";

    IF NOT FOUND THEN
        RAISE EXCEPTION 'The selected academic year does not exist.';
    END IF;

    IF NEW."startDate" < parent_start OR NEW."endDate" > parent_end THEN
        RAISE EXCEPTION 'Academic term dates must fall within its academic year.';
    END IF;

    IF NEW."isActive" = TRUE AND parent_current = FALSE THEN
        RAISE EXCEPTION 'An active term must belong to the current academic year.';
    END IF;

    IF EXISTS (
        SELECT 1
        FROM "AcademicTerm" existing
        WHERE existing."academicYearId" = NEW."academicYearId"
          AND existing."id" <> COALESCE(NEW."id", -1)
          AND daterange(existing."startDate", existing."endDate", '[]')
              && daterange(NEW."startDate", NEW."endDate", '[]')
    ) THEN
        RAISE EXCEPTION 'Academic term dates cannot overlap another term in the same year.';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "AcademicTerm_validate_calendar"
BEFORE INSERT OR UPDATE OF "academicYearId", "startDate", "endDate", "isActive"
ON "AcademicTerm"
FOR EACH ROW
EXECUTE FUNCTION validate_academic_term_calendar();

-- Do not deactivate a current year while one of its terms remains active.
CREATE OR REPLACE FUNCTION protect_current_academic_year()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD."isCurrent" = TRUE AND NEW."isCurrent" = FALSE
       AND EXISTS (
           SELECT 1
           FROM "AcademicTerm"
           WHERE "academicYearId" = OLD."id"
             AND "isActive" = TRUE
       )
    THEN
        RAISE EXCEPTION 'Deactivate the active term before deactivating its academic year.';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "AcademicYear_protect_active_term"
BEFORE UPDATE OF "isCurrent"
ON "AcademicYear"
FOR EACH ROW
EXECUTE FUNCTION protect_current_academic_year();

