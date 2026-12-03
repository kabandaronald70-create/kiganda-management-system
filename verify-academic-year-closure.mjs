import 'dotenv/config';
import pg from 'pg';

const client = new pg.Client({
  connectionString: process.env.DIRECT_URL || process.env.DATABASE_URL,
});

try {
  await client.connect();

  const result = await client.query(`
    SELECT
      column_name,
      data_type,
      is_nullable,
      column_default
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'AcademicYear'
      AND column_name = 'isClosed';
  `);

  console.table(result.rows);

  if (result.rows.length !== 1) {
    throw new Error('AcademicYear.isClosed was not found.');
  }

  const counts = await client.query(`
    SELECT
      COUNT(*)::int AS academic_years,
      COUNT(*) FILTER (WHERE "isClosed" = true)::int AS closed_years
    FROM "AcademicYear";
  `);

  console.table(counts.rows);
} finally {
  await client.end();
}
