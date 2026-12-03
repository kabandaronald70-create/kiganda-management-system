import "dotenv/config";
import { Pool } from "pg";

if (!process.env.DIRECT_URL) {
    throw new Error("DIRECT_URL is not configured.");
}

const pool = new Pool({
    connectionString: process.env.DIRECT_URL,
    ssl: { rejectUnauthorized: false },
    max: 1,
});

async function report(title, query) {
    console.log(`\n========== ${title} ==========`);
    const result = await pool.query(query);
    console.table(result.rows);
}

try {
    await report(
        "ACADEMIC ASSESSMENTS BY YEAR AND TERM",
        `SELECT "academicYear", "term", COUNT(*)::int AS records
         FROM "Assessment"
         GROUP BY "academicYear", "term"
         ORDER BY "academicYear", "term"`
    );

    await report(
        "FEE ASSESSMENTS BY YEAR AND TERM",
        `SELECT "academicYear", "term", COUNT(*)::int AS records
         FROM "FeeAssessment"
         GROUP BY "academicYear", "term"
         ORDER BY "academicYear", "term"`
    );

    await report(
        "MARKS BY YEAR AND TERM",
        `SELECT "academicYear", "term",
                COUNT(*)::int AS records,
                COUNT(*) FILTER (WHERE "assessmentId" IS NULL)::int
                    AS historical_unlinked_records
         FROM "Mark"
         GROUP BY "academicYear", "term"
         ORDER BY "academicYear", "term"`
    );

    await report(
        "ATTENDANCE DATE RANGE",
        `SELECT COUNT(*)::int AS records,
                MIN("date") AS earliest_record,
                MAX("date") AS latest_record
         FROM "Attendance"`
    );

    await report(
        "ATTENDANCE COUNTS BY CALENDAR YEAR",
        `SELECT EXTRACT(YEAR FROM "date")::int AS calendar_year,
                COUNT(*)::int AS records
         FROM "Attendance"
         GROUP BY EXTRACT(YEAR FROM "date")
         ORDER BY calendar_year`
    );

    await report(
        "FEE PAYMENTS BY ASSOCIATED FEE PERIOD",
        `SELECT fa."academicYear", fa."term",
                COUNT(fp."id")::int AS payment_records,
                MIN(fp."date") AS earliest_payment,
                MAX(fp."date") AS latest_payment
         FROM "FeeAssessment" fa
         LEFT JOIN "FeePayment" fp
             ON fp."assessmentId" = fa."id"
         GROUP BY fa."academicYear", fa."term"
         ORDER BY fa."academicYear", fa."term"`
    );

    console.log("\nInventory completed. No database records were modified.");
} finally {
    await pool.end();
}
