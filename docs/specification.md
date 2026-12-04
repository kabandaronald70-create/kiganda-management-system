# Kiganda Management System — Product Specification

## 1. Project Description

Kiganda Management System is a full-stack school management application developed for Highway Secondary School Kiganda.

The system brings student records, academic assessments, marks, attendance and school-fee workflows into a centralized database-backed application. It provides role-specific access so administrators, teachers, parents and bursars can use the functions relevant to their responsibilities.

## 2. Problem and Purpose

School information can become difficult to maintain when student records, academic results, attendance registers and fee records are managed in separate paper files or spreadsheets.

The system aims to:

- Centralize student and guardian records.
- Support teachers in managing assessments, marks and attendance.
- Give parents access to information about their linked children.
- Support fee assessment and payment recording.
- Apply role-based access to sensitive school information.
- Maintain academic-year and term context for academic and financial records.

## 3. Intended Users

| User | Main system use |
|---|---|
| Administrator | Student records, teacher assignments, academic configuration, grading and authorized administrative workflows |
| Teacher | Assigned students, assessments, marks, attendance and grading information |
| Parent or guardian | Linked children's academic results and fee information |
| Bursar | Fee assessments, payment recording and payment history |

The application supports the roles `admin`, `teacher`, `parent` and `bursar`.

## 4. Functional Requirements

### 4.1 Accounts and authentication

- Users can sign in using email and password.
- Passwords are hashed before storage.
- Authenticated users receive a role-aware session.
- Users can sign out.
- Protected dashboard routes require authentication.
- Public registration creates parent accounts; public visitors cannot select privileged roles.
- Access to protected API operations is checked on the server.

### 4.2 Student management

- Authorized administrators can list student records.
- Administrators can create student records with required student and guardian information.
- Administrators can retrieve and update individual student records.
- Student deletion is implemented as soft archiving rather than permanent deletion.
- Guardian relationships must refer to valid parent accounts.

### 4.3 Teacher assignments

- Authorized users can manage teacher assignments.
- Assignments define the academic classes, streams and subjects for which a teacher is responsible.
- Teacher academic workflows must respect those assignments.

### 4.4 Academic assessments and marks

- Authorized users can create academic assessments.
- Teachers can access assessments relevant to their assigned teaching responsibilities.
- Teachers can enter and update student marks.
- Assessment scores cannot exceed 100.
- Individual assessments may use a lower maximum score.
- Grades are determined using the configured grading scale.

### 4.5 Grading scales

- Authorized administrators can manage grading scales.
- A grading scale contains grade bands.
- Configured bands must be valid, contiguous and cover the score range from 0 to 100.
- The application supports grading-scale configuration with between 2 and 20 bands.

### 4.6 Attendance

- Teachers can record and update attendance for their assigned classes and streams.
- Supported attendance statuses are Present, Absent, Late and Excused.
- Administrators can view attendance across classes and streams but cannot create or update attendance records through the attendance workflow.
- Parents and bursars do not have access to the attendance module.

### 4.7 Parent portal

- Parents can view students linked to their account.
- Parents can view available academic results and fee information for those students.
- Parent data queries are scoped using the authenticated parent's identity.
- Parents cannot access other families' records by changing a browser-supplied identifier.

### 4.8 Fee management

- Authorized administrators and bursars can manage fee assessments.
- Authorized administrators and bursars can record fee payments.
- The system maintains payment history.
- Duplicate payment submissions are handled to reduce the risk of duplicate receipts.
- Fee assessments with existing payments cannot be deleted through the protected assessment workflow.
- Fee operations follow the configured academic-period restrictions.

### 4.9 Academic calendar

- Administrators can create academic years and their three terms.
- New academic years are created inactive.
- Administrators explicitly activate an academic year and term.
- Academic-year and term dates must satisfy chronological and database constraints.
- Controlled edits to the active calendar are recorded in the audit trail.
- Closed historical academic years are read-only for all roles.
- Future draft academic years can be edited in calendar administration but cannot receive academic or fee records until activated.
- If no academic calendar is configured, existing application behavior is preserved.

Official academic-year and term dates must be entered by an authorized administrator. Existing test or historical records must not be used to infer official calendar dates.

## 5. Main Application Routes

### Public

- `/`
- `/login`
- `/register`

### Dashboard

- `/dashboard`
- `/dashboard/access`
- `/dashboard/students`
- `/dashboard/students/new`
- `/dashboard/my-students`
- `/dashboard/teacher-assignments`
- `/dashboard/assessments`
- `/dashboard/assessments/[id]/marks`
- `/dashboard/attendance`
- `/dashboard/grading-scales`
- `/dashboard/fees`
- `/dashboard/fees/assessments`
- `/dashboard/fees/history`
- `/dashboard/academic-calendar`

Route access depends on authentication and the user's role.

## 6. API Requirements

The application exposes database-backed API Route Handlers.

| Method | Endpoint | Purpose |
|---|---|---|
| GET, POST | `/api/students` | List and create student records |
| GET, PUT, DELETE | `/api/students/[id]` | Retrieve, update and archive a student |
| GET | `/api/parent/portal` | Retrieve the authenticated parent's portal data |
| GET and supported write operations | `/api/teacher/assignments` | Teacher assignment workflows |
| GET, POST | `/api/teacher/assessments` | Retrieve and create academic assessments |
| GET and supported write operations | `/api/teacher/marks` | Retrieve and record marks |
| GET and supported write operations | `/api/teacher/attendance` | Retrieve and record attendance |
| GET and supported write operations | `/api/teacher/grading-scales` | Grading scale workflows |
| POST | `/api/fees` | Record a fee payment |
| GET | `/api/fees/students` | Retrieve student information for fee workflows |
| GET and supported write operations | `/api/fees/assessments` | Fee assessment workflows |
| GET | `/api/fees/history` | Retrieve payment history |
| GET | `/api/academic-calendar/context` | Retrieve academic-period context |
| GET and supported write operations | `/api/admin/academic-calendar` | Academic calendar administration |
| POST | `/api/admin/academic-calendar/activate` | Activate an academic year or term |

Each endpoint must enforce its own authentication, authorization, validation and business rules. The table summarizes endpoint responsibilities; the implemented route handlers define the exact supported methods and request schemas.

## 7. Data and Technical Architecture

- **Framework:** Next.js App Router
- **Language:** TypeScript
- **UI:** React
- **Styling:** Tailwind CSS
- **Authentication:** Auth.js v5 Credentials provider
- **Password hashing:** bcryptjs
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Database hosting:** Neon
- **Deployment:** Vercel

The Prisma data model includes User, Student, TeacherAssignment, Assessment, GradingScale, GradeBand, Mark, Attendance, FeeAssessment, FeePayment, AcademicYear, AcademicTerm and AcademicCalendarAudit.

Server Components are used for server-rendered application experiences. Client Components are used where browser interaction or client-side state is required. API Route Handlers perform protected database operations consumed by the relevant client components.

## 8. Non-Functional Requirements

### Security

- Enforce role-based access on the server.
- Keep secrets and database credentials out of source control.
- Hash passwords before storing them.
- Scope parent queries to the authenticated parent.
- Restrict teachers to assigned academic responsibilities.
- Validate user input before database writes.
- Preserve historical academic records as read-only when the calendar is configured.

### Usability and accessibility

- Provide responsive layouts for desktop and mobile.
- Use consistent navigation and shared interface components.
- Provide clear loading, error, success and empty states.
- Use semantic HTML and accessible form controls.
- Evaluate text and interface contrast against WCAG requirements.

### Maintainability

- Use TypeScript for application code and API data contracts.
- Use reusable components for repeated interface patterns.
- Keep database schema changes in Prisma migrations.
- Maintain consistent formatting through the project's Prettier configuration.
- Document setup, deployment and known limitations in the README.

## 9. Current Scope and Future Opportunities

The current application includes authentication, role-aware dashboards, student management, teacher assignments, academic assessments, marks, attendance, grading scales, parent portal data, fee workflows and academic calendar administration.

Potential future improvements include:

- SMS notifications to parents and guardians.
- Mobile money payment integration.
- Printable academic reports.
- Timetable management.
- Additional automated integration and end-to-end tests.
- Further accessibility and performance testing.

These are future opportunities, not claims that the integrations are already implemented.

## 10. Known Operational Considerations

- Official academic calendar dates must be configured by an authorized administrator.
- Privileged demonstration accounts must be provisioned securely; public registration creates parent accounts only.
- Production environment variables and database migrations must be configured before deployment.
- Automated test coverage should be expanded for critical role permissions, academic workflows, attendance and fee operations.
