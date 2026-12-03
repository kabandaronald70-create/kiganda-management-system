import "dotenv/config";
import pg from "pg";

const { Client } = pg;

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

try {
  await client.connect();

  console.log("\n========== ACADEMIC CALENDAR TABLES ==========");

  const tables = await client.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name IN (
        'AcademicYear',
        'AcademicTerm',
        'AcademicCalendarAudit'
      )
    ORDER BY table_name;
  `);

  console.table(tables.rows);

  console.log("\n========== ACADEMIC CALENDAR INDEXES ==========");

  const indexes = await client.query(`
    SELECT indexname, indexdef
    FROM pg_indexes
    WHERE schemaname = 'public'
      AND tablename IN (
        'AcademicYear',
        'AcademicTerm',
        'AcademicCalendarAudit'
      )
    ORDER BY tablename, indexname;
  `);

  console.table(indexes.rows);

  console.log("\n========== ACADEMIC CALENDAR CHECK CONSTRAINTS ==========");

  const constraints = await client.query(`
    SELECT
      conrelid::regclass AS table_name,
      conname AS constraint_name,
      pg_get_constraintdef(oid) AS definition
    FROM pg_constraint
    WHERE conrelid IN (
      '"AcademicYear"'::regclass,
      '"AcademicTerm"'::regclass
    )
    ORDER BY conrelid::regclass::text, conname;
  `);

  console.table(constraints.rows);

  console.log("\n========== ACADEMIC CALENDAR TRIGGERS ==========");

  const triggers = await client.query(`
    SELECT
      event_object_table AS table_name,
      trigger_name,
      event_manipulation,
      action_timing,
      action_statement
    FROM information_schema.triggers
    WHERE trigger_schema = 'public'
      AND event_object_table IN ('AcademicYear', 'AcademicTerm')
    ORDER BY event_object_table, trigger_name;
  `);

  console.table(triggers.rows);

  console.log("\n========== ACADEMIC CALENDAR FUNCTION NAMES ==========");

  const functions = await client.query(`
    SELECT
      p.proname AS function_name,
      pg_get_function_identity_arguments(p.oid) AS arguments
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname IN (
        'prevent_academic_year_overlap',
        'validate_academic_term_calendar',
        'protect_current_academic_year'
      )
    ORDER BY p.proname;
  `);

  console.table(functions.rows);

  console.log("\n========== EXISTING CALENDAR RECORD COUNTS ==========");

  const counts = await client.query(`
    SELECT
      (SELECT COUNT(*) FROM "AcademicYear") AS academic_years,
      (SELECT COUNT(*) FROM "AcademicTerm") AS academic_terms,
      (SELECT COUNT(*) FROM "AcademicCalendarAudit") AS audit_records;
  `);

  console.table(counts.rows);

  console.log("\n========== DATABASE VERIFICATION COMPLETE ==========");
} catch (error) {
  console.error("Verification failed:", error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
