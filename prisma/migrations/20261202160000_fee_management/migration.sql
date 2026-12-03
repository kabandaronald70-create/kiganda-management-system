-- AlterTable
ALTER TABLE "FeeAssessment" ADD COLUMN     "academicYear" INTEGER NOT NULL,
ALTER COLUMN "amountDue" SET DATA TYPE DECIMAL(12,2);

-- AlterTable
ALTER TABLE "FeePayment" ADD COLUMN     "assessmentId" INTEGER NOT NULL,
ALTER COLUMN "amount" SET DATA TYPE DECIMAL(12,2);

-- CreateIndex
CREATE UNIQUE INDEX "FeeAssessment_class_term_academicYear_key" ON "FeeAssessment"("class", "term", "academicYear");

-- CreateIndex
CREATE INDEX "FeePayment_studentId_date_idx" ON "FeePayment"("studentId", "date");

-- CreateIndex
CREATE INDEX "FeePayment_assessmentId_idx" ON "FeePayment"("assessmentId");

-- AddForeignKey
ALTER TABLE "FeePayment" ADD CONSTRAINT "FeePayment_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "FeeAssessment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
