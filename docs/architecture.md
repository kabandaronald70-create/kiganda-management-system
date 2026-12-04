# Kiganda Management System — Architecture and Design

## 1. Project Architecture

Kiganda Management System is a full-stack school management application for Highway Secondary School Kiganda. It uses the Next.js App Router, TypeScript, React, Tailwind CSS, Auth.js and PostgreSQL through Prisma ORM.

The application follows a database-backed architecture:

1. Next.js pages and layouts provide the application interface.
2. Server Components render pages and retrieve data where appropriate.
3. Client Components handle interactive workflows and browser-side state.
4. API Route Handlers authenticate and authorize requests, validate input, and perform database operations through Prisma.
5. PostgreSQL stores application records.

Client Components that need server-managed data consume the corresponding API endpoints. Authorization is enforced on the server; hiding a navigation link is not treated as sufficient access control.

## 2. Application Routes

### Public routes

- `/` — Public landing page.
- `/login` — User login.
- `/register` — Public registration.

### Dashboard routes

- `/dashboard` — Role-specific dashboard.
- `/dashboard/access` — Dashboard access information.
- `/dashboard/students` — Student records.
- `/dashboard/students/new` — Student creation.
- `/dashboard/my-students` — Teacher's assigned students.
- `/dashboard/teacher-assignments` — Teacher assignment management.
- `/dashboard/assessments` — Academic assessment management.
- `/dashboard/assessments/[id]/marks` — Marks for an assessment.
- `/dashboard/attendance` — Attendance management.
- `/dashboard/grading-scales` — Grading scale management.
- `/dashboard/fees` — Fee payment workflow.
- `/dashboard/fees/assessments` — Fee assessment management.
- `/dashboard/fees/history` — Fee payment history.
- `/dashboard/academic-calendar` — Academic calendar administration.

The dashboard navigation and server-side access rules depend on the authenticated user's role.

## 3. Reusable Components

The application uses shared components to maintain consistent presentation and behavior across pages.

- `Sidebar` — Shared dashboard navigation with role-aware links and account actions.
- `DataTable` — Reusable tabular presentation for record lists.
- `AcademicPeriodProvider` — Provides academic-period context to dashboard sections.
- `AcademicPeriodSelector` — Displays and manages the selected academic period where permitted.
- `EmptyState` — Consistent accessible presentation when a page has no records to display.

Other components support specific workflows, including parent and teacher dashboards, assessment management, marks entry, attendance, grading scales and fee management.

## 4. Data Model

The Prisma data model includes the following principal entities:

1. **User** — User identity, credentials and role.
2. **Student** — Student identity, class, stream and guardian relationship.
3. **TeacherAssignment** — Teacher assignments to academic classes, streams and subjects.
4. **Assessment** — Academic assessment definitions.
5. **GradingScale** — A grading configuration.
6. **GradeBand** — Individual grade ranges within a grading scale.
7. **Mark** — A student's assessment result.
8. **Attendance** — Student attendance records.
9. **FeeAssessment** — Fees assessed for students or applicable groups.
10. **FeePayment** — Recorded fee payments.
11. **AcademicYear** — Academic-year configuration and status.
12. **AcademicTerm** — Terms belonging to an academic year.
13. **AcademicCalendarAudit** — Audit records for academic calendar changes.

Relationships connect students to guardians, marks, attendance and fee records; teachers to their assignments; assessments to marks; grading scales to grade bands; and academic years to their terms.

The Prisma schema is the authoritative definition of database fields, relationships, constraints and indexes.

## 5. API Architecture

API Route Handlers are located under `app/api` and perform server-side operations.

Principal endpoint groups include:

| Endpoint | Purpose |
|---|---|
| `/api/students` | List and create student records |
| `/api/students/[id]` | Retrieve, update and archive a student |
| `/api/parent/portal` | Retrieve the authenticated parent's linked student information |
| `/api/teacher/assignments` | Manage teacher assignments |
| `/api/teacher/assessments` | Retrieve and create academic assessments |
| `/api/teacher/marks` | Enter and update student marks |
| `/api/teacher/attendance` | Retrieve and record attendance |
| `/api/teacher/grading-scales` | Retrieve and manage grading scales |
| `/api/fees` | Record fee payments |
| `/api/fees/students` | Retrieve student information for fee workflows |
| `/api/fees/assessments` | Manage fee assessments |
| `/api/fees/history` | Retrieve payment history |
| `/api/academic-calendar/context` | Retrieve academic-period context |
| `/api/admin/academic-calendar` | Manage academic calendar configuration |
| `/api/admin/academic-calendar/activate` | Activate an academic year or term |

Each endpoint is responsible for its own authentication, role authorization, input validation and applicable business rules.

## 6. Authentication and Authorization

Auth.js v5 provides credential-based authentication. Passwords are hashed and verified with bcryptjs. JWT sessions carry the authenticated user's identifier and role.

The application supports four roles:

- `admin`
- `teacher`
- `parent`
- `bursar`

Dashboard access is role-dependent. API handlers also enforce permissions independently of dashboard navigation.

Parents can retrieve information only for students linked to their authenticated account. Teachers are restricted to their assigned academic responsibilities. Bursars have access to fee-related workflows, while administrative permissions are controlled by the relevant endpoint rules.

See [auth-strategy.md](auth-strategy.md) for the authentication and authorization details.

## 7. Academic Calendar Rules

The academic calendar consists of academic years and their terms.

- New academic years are created inactive.
- An administrator must explicitly activate an academic year and its active term.
- A configured active academic year and term determine when academic and fee records may be written.
- Closed historical academic years are read-only.
- Future draft years may be edited in calendar administration but cannot receive academic or fee records until activated.
- Controlled edits to the active calendar are audited.
- If no academic calendar has been configured, existing application behavior is preserved rather than accidentally blocking writes.

Official calendar dates must be configured by an administrator; existing test or historical records must not be treated as official calendar dates.

## 8. Design and User Experience

The interface uses Tailwind CSS and shared layout components to maintain a consistent dashboard experience.

The design prioritizes:

- Clear navigation based on user responsibilities.
- Responsive layouts for desktop and mobile screens.
- Readable tables and forms for school records.
- Consistent feedback for loading, errors, successful actions and empty data.
- Accessible semantic elements and descriptive form controls.
- Consistent spacing, typography and visual hierarchy.

Accessibility and color contrast should be evaluated against the applicable WCAG requirements rather than inferred from a Lighthouse score alone.

## 9. Deployment

The application is deployed through Vercel. PostgreSQL is hosted using Neon, and Prisma manages the database schema and migrations.

The production deployment requires the appropriate database connection settings and Auth.js secret to be configured in the deployment environment. Secret values must never be committed to the repository.

Database migrations should be applied through a controlled deployment process before application code that depends on them is released.
