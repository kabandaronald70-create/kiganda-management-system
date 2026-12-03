import "dotenv/config";
import { Pool } from "pg";

const pool = new Pool({
    connectionString: process.env.DIRECT_URL,
    ssl: { rejectUnauthorized: false },
    max: 1,
});

try {
    console.log("\n========== FAILED MIGRATION RECORD ==========");

    const migration = await pool.query(`
        SELECT migration_name, started_at, finished_at,
               rolled_back_at, logs
        FROM "_prisma_migrations"
        WHERE migration_name = '20261203101001_academic_calendar'
    `);

    console.table(migration.rows);

    console.log("\n========== CALENDAR TABLES ==========");

    const tables = await pool.query(`
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema = 'public'
          AND table_name IN (
              'AcademicYear',
              'AcademicTerm',
              'AcademicCalendarAudit'
          )
        ORDER BY table_name
    `);

    console.table(tables.rows);

    console.log("\n========== CALENDAR FUNCTIONS ==========");

    const functions = await pool.query(`
        SELECT routine_name
        FROM information_schema.routines
        WHERE routine_schema = 'public'
          AND routine_name IN (
              'prevent_academic_year_overlap',
              'validate_academic_term_calendar',
              'protect_current_academic_year'
          )
        ORDER BY routine_name
    `);

    console.table(functions.rows);

    console.log("\n========== CALENDAR INDEXES ==========");

    const indexes = await pool.query(`
        SELECT indexname
        FROM pg_indexes
        WHERE schemaname = 'public'
          AND (
              tablename = 'AcademicYear'
              OR tablename = 'AcademicTerm'
              OR tablename = 'AcademicCalendarAudit'
          )
        ORDER BY indexname
    `);

    console.table(indexes.rows);

    console.log("\nInspection completed. No database changes made.");
} finally {
    await pool.end();
}
