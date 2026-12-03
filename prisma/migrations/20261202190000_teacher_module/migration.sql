-- AlterTable
ALTER TABLE "Attendance" ADD COLUMN     "recordedById" INTEGER;

-- AlterTable
ALTER TABLE "Mark" ADD COLUMN     "assessmentId" INTEGER;

-- CreateTable
CREATE TABLE "TeacherAssignment" (
    "id" SERIAL NOT NULL,
    "teacherId" INTEGER NOT NULL,
    "class" TEXT NOT NULL,
    "stream" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TeacherAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Assessment" (
    "id" SERIAL NOT NULL,
    "assignmentId" INTEGER NOT NULL,
    "gradingScaleId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "term" TEXT NOT NULL,
    "academicYear" INTEGER NOT NULL,
    "maxScore" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Assessment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GradingScale" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GradingScale_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GradeBand" (
    "id" SERIAL NOT NULL,
    "gradingScaleId" INTEGER NOT NULL,
    "grade" TEXT NOT NULL,
    "minimumPercent" DECIMAL(5,2) NOT NULL,
    "maximumPercent" DECIMAL(5,2) NOT NULL,
    "remark" TEXT NOT NULL,

    CONSTRAINT "GradeBand_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TeacherAssignment_teacherId_idx" ON "TeacherAssignment"("teacherId");

-- CreateIndex
CREATE INDEX "TeacherAssignment_class_stream_subject_idx" ON "TeacherAssignment"("class", "stream", "subject");

-- CreateIndex
CREATE UNIQUE INDEX "TeacherAssignment_teacherId_class_stream_subject_key" ON "TeacherAssignment"("teacherId", "class", "stream", "subject");

-- CreateIndex
CREATE INDEX "Assessment_assignmentId_academicYear_term_idx" ON "Assessment"("assignmentId", "academicYear", "term");

-- CreateIndex
CREATE INDEX "Assessment_gradingScaleId_idx" ON "Assessment"("gradingScaleId");

-- CreateIndex
CREATE UNIQUE INDEX "Assessment_assignmentId_name_term_academicYear_key" ON "Assessment"("assignmentId", "name", "term", "academicYear");

-- CreateIndex
CREATE UNIQUE INDEX "GradingScale_name_key" ON "GradingScale"("name");

-- CreateIndex
CREATE INDEX "GradeBand_gradingScaleId_idx" ON "GradeBand"("gradingScaleId");

-- CreateIndex
CREATE UNIQUE INDEX "GradeBand_gradingScaleId_grade_key" ON "GradeBand"("gradingScaleId", "grade");

-- CreateIndex
CREATE INDEX "Attendance_date_idx" ON "Attendance"("date");

-- CreateIndex
CREATE INDEX "Attendance_recordedById_idx" ON "Attendance"("recordedById");

-- CreateIndex
CREATE INDEX "Mark_studentId_academicYear_term_idx" ON "Mark"("studentId", "academicYear", "term");

-- CreateIndex
CREATE UNIQUE INDEX "Mark_assessmentId_studentId_key" ON "Mark"("assessmentId", "studentId");

-- CreateIndex
CREATE INDEX "Student_class_stream_isArchived_idx" ON "Student"("class", "stream", "isArchived");

-- AddForeignKey
ALTER TABLE "TeacherAssignment" ADD CONSTRAINT "TeacherAssignment_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Assessment" ADD CONSTRAINT "Assessment_assignmentId_fkey" FOREIGN KEY ("assignmentId") REFERENCES "TeacherAssignment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Assessment" ADD CONSTRAINT "Assessment_gradingScaleId_fkey" FOREIGN KEY ("gradingScaleId") REFERENCES "GradingScale"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GradeBand" ADD CONSTRAINT "GradeBand_gradingScaleId_fkey" FOREIGN KEY ("gradingScaleId") REFERENCES "GradingScale"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mark" ADD CONSTRAINT "Mark_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_recordedById_fkey" FOREIGN KEY ("recordedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;


-- Prevent multiple attendance records for the same student on one calendar day.
CREATE UNIQUE INDEX "Attendance_studentId_calendarDate_key"
ON "Attendance" ("studentId", (("date")::date));