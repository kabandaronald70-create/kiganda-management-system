# Kiganda Management System

A full-stack school management platform developed for **Highway Secondary School, Kiganda**, to support the administration of student records, academic activities, attendance, and school finances.

The application provides role-based dashboards for administrators, teachers, parents, and bursars. It is designed to improve access to school information, simplify administrative processes, and give parents visibility into their children's academic progress and fee accounts.

## Project Links

- **Live Application:** https://kiganda-management-system.vercel.app/
- **GitHub Repository:** https://github.com/kabandaronald70-create/kiganda-management-system

## Project Developer

This project was developed individually.

- **Ronald Kabanda** - Developer and Project Lead

## Intended Users

The system supports four primary user roles:

| Role          | Main responsibilities                                                                                                |
| ------------- | -------------------------------------------------------------------------------------------------------------------- |
| Administrator | Manage students, guardians, teachers, assignments, academic records, grading scales, and academic calendar settings. |
| Teacher       | View assigned classes, manage assessments, enter marks, and record attendance for authorized classes.                |
| Parent        | View linked children's academic results, fee assessments, outstanding balances, and payment history.                 |
| Bursar        | Manage fee assessments, record payments, and review financial records.                                               |

Access to pages and operations is controlled by authentication and role-based authorization.

## Main Features

### 1. Authentication and Access Control

- User registration and login.
- Credentials-based authentication using Auth.js.
- Password hashing with bcryptjs.
- Protected dashboard routes.
- Role-based access restrictions.
- Logout functionality.
- Public registration assigns the parent role. Privileged accounts are provisioned separately.

### 2. Student Management

- Register student records.
- Associate students with parent accounts.
- View student information.
- Edit student records.
- Archive students without physically deleting their records.
- Restrict student management operations to authorized administrators.

### 3. Teacher Management and Academic Activities

- Assign teachers to classes, streams, and subjects.
- View assigned teaching responsibilities.
- Create academic assessments.
- Enter and manage student marks.
- Calculate grades using configurable grading scales.
- Enforce assessment maximum scores.
- Record and review student attendance.
- Restrict teachers to their assigned classes and subjects.

### 4. Parent Portal

Parents have a dedicated dashboard displaying information belonging to their linked children.

The portal includes:

- Linked student records.
- Academic results.
- Assessment information.
- Fee assessments and outstanding balances.
- Fee payment history.

Parent records are retrieved using the authenticated parent's account rather than a parent identifier supplied by the browser.

### 5. School Finance Management

- Create and manage fee assessments.
- Record student fee payments.
- Validate payment amounts and receipt numbers.
- Prevent duplicate receipt processing.
- View payment history.
- Calculate outstanding balances from fee assessments and recorded payments.
- Restrict financial operations according to user roles.

### 6. Academic Calendar

- Create and manage academic years.
- Configure academic terms.
- Activate an academic year and term.
- Maintain an academic calendar audit trail.
- Restrict academic and financial write operations to the active academic period once the calendar is configured.
- Preserve historical academic records as read-only.

Official academic dates must be configured by an authorized administrator before calendar-dependent restrictions are activated.

## Technology Stack

| Technology              | Purpose                               |
| ----------------------- | ------------------------------------- |
| Next.js 16 (App Router) | Full-stack application framework      |
| React 19                | User interface                        |
| TypeScript              | Type-safe application development     |
| Tailwind CSS 4          | Styling and responsive layouts        |
| Auth.js v5              | Authentication and session management |
| Prisma ORM 7            | Database access and schema management |
| PostgreSQL              | Relational database                   |
| Neon                    | Hosted PostgreSQL database            |
| bcryptjs                | Password hashing                      |
| ESLint 9                | Code quality and linting              |
| Prettier 3              | Code formatting                       |

## Application Architecture

The application uses the Next.js App Router.

- Server Components handle server-side rendering and database-backed page content.
- Client Components handle interactive forms, dashboards, and browser-side state.
- API Route Handlers provide authenticated endpoints for database operations.
- Prisma manages database queries and transactions.
- Auth.js manages authentication and session information.
- Middleware protects dashboard routes and enforces role-based navigation restrictions.
- Shared components provide consistent navigation, tables, academic-period selection, and empty-state feedback.

### Database Models

The main database models include:

- User
- Student
- TeacherAssignment
- Assessment
- GradingScale
- GradeBand
- Mark
- Attendance
- FeePayment
- FeeAssessment
- AcademicYear
- AcademicTerm
- AcademicCalendarAudit

The database uses relational constraints and indexes to maintain data integrity and support application queries.

## API Overview

The application exposes API Route Handlers for the following operations.

| Endpoint                                | Purpose                                                |
| --------------------------------------- | ------------------------------------------------------ |
| `/api/auth/[...nextauth]`               | Authentication                                         |
| `/api/students`                         | Retrieve and register student records                  |
| `/api/students/[id]`                    | Retrieve, update, and archive student records          |
| `/api/parents`                          | Retrieve parent accounts for authorized administration |
| `/api/teacher/assignments`              | Manage teacher assignments                             |
| `/api/teacher/assessments`              | Manage academic assessments                            |
| `/api/teacher/marks`                    | Manage student marks                                   |
| `/api/teacher/attendance`               | Manage attendance records                              |
| `/api/teacher/grading-scales`           | Manage grading scales                                  |
| `/api/fees`                             | Record fee payments                                    |
| `/api/fees/assessments`                 | Manage fee assessments                                 |
| `/api/fees/history`                     | Retrieve payment history                               |
| `/api/fees/students`                    | Retrieve students for financial operations             |
| `/api/parent/portal`                    | Retrieve authenticated parent's children's information |
| `/api/academic-calendar/context`        | Retrieve academic-period context                       |
| `/api/admin/academic-calendar`          | Manage academic years and terms                        |
| `/api/admin/academic-calendar/activate` | Activate an academic year and term                     |

API access is protected by authentication, role checks, input validation, and database constraints where applicable.

## Local Installation and Setup

### Prerequisites

Install the following:

- Node.js 20.9 or later.
- npm.
- PostgreSQL database access.
- Git.

### 1. Clone the repository

```bash
git clone https://github.com/kabandaronald70-create/kiganda-management-system.git
cd kiganda-management-system
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

Configure the following variables using your own database and authentication credentials:

```env
DATABASE_URL="your-postgresql-connection-string"
DIRECT_URL="your-direct-postgresql-connection-string"
AUTH_SECRET="your-generated-auth-secret"
```

- `DATABASE_URL` is used by the application at runtime.
- `DIRECT_URL` is used by Prisma CLI operations.
- `AUTH_SECRET` is used by Auth.js to secure authentication sessions and tokens.

Do not commit `.env` files or expose secret values.

### 4. Apply database migrations

```bash
npx prisma migrate deploy
```

This applies the committed database migrations to the configured database.

### 5. Generate the Prisma Client

```bash
npx prisma generate
```

### 6. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

### 7. Validate the production build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

### Available npm Scripts

| Command         | Description                                      |
| --------------- | ------------------------------------------------ |
| `npm run dev`   | Start the development server                     |
| `npm run build` | Generate Prisma Client and build the application |
| `npm run start` | Start the production server                      |
| `npm run lint`  | Run ESLint                                       |

## Deployment

The production application is deployed on Vercel.

**Production URL:** https://kiganda-management-system.vercel.app/

Deployment requirements:

1. Connect the GitHub repository to Vercel.
2. Configure the required environment variables in Vercel Project Settings.
3. Ensure the PostgreSQL database is accessible.
4. Configure `DATABASE_URL`, `DIRECT_URL`, and `AUTH_SECRET`.
5. Deploy the application.

The production build command is:

```bash
npm run build
```

Prisma migrations should be applied to the production database using a controlled deployment process before the application depends on newly introduced database structures.

## Access Instructions and Demonstration

The application supports public parent registration and authenticated access to role-specific dashboards.

### Parent demonstration

1. Open the production application.
2. Select Register.
3. Create a parent account.
4. Sign in using the registered credentials.
5. Open the parent dashboard.
6. Review linked children, academic results, fee balances, and payment history.

A parent account must have student records associated with it before the corresponding academic and financial information can be displayed.

### Administrator demonstration

Use an authorized administrator account to:

1. Sign in.
2. Open the student management page.
3. Register or update student records.
4. Associate students with parent accounts.
5. Manage teacher assignments.
6. Configure assessments and grading scales.
7. Review academic and administrative records.

### Teacher demonstration

Use an authorized teacher account to:

1. Sign in.
2. Review assigned classes and subjects.
3. Open academic assessments.
4. Enter student marks.
5. Record attendance for authorized classes.

### Bursar demonstration

Use an authorized bursar account to:

1. Sign in.
2. Open fee management.
3. Review fee assessments.
4. Record a student payment.
5. Review payment history and outstanding balances.

Privileged demonstration accounts must be provided separately by the project owner or instructor. Development seed credentials should not be assumed to exist in the production database.

## Security and Data Integrity

The application implements several safeguards:

- Passwords are hashed before storage.
- Dashboard pages require authentication.
- API endpoints enforce role-based permissions.
- Parent portal queries are scoped to the authenticated parent.
- Student records are archived rather than physically deleted through the normal student-management interface.
- Payment receipt numbers are validated and protected against duplicate processing.
- Academic marks cannot exceed their assessment maximum scores.
- Academic and financial operations respect configured active academic periods.
- Historical academic records are protected from modification through the application.

## Known Limitations and Future Improvements

- Official academic-year and term dates still require administrator configuration.
- Privileged production demonstration accounts must be provisioned separately.
- Automated test coverage can be expanded across authentication, academic, attendance, and finance workflows.
- Additional automated accessibility and cross-browser testing would strengthen quality assurance.
- Future improvements may include downloadable academic reports, automated parent notifications, and more advanced financial reporting.

## Project Workflow

Development was organized around Git feature branches and issue-based implementation.

The repository includes branches for:

- Initial project setup.
- Architecture and design.
- Dashboard and data-table implementation.
- Earlier project modifications.
- Week 06 teacher, parent, and finance features.

The Week 06 implementation brought together teacher academic workflows, parent portal functionality, and fee tracking and payment management.

## License

This project was developed as an academic project for educational and demonstration purposes.
