# Kiganda Management System — Authentication and Authorization Strategy

## 1. Selected Authentication Approach

The application uses Auth.js v5 with the Credentials provider for email-and-password authentication.

This approach allows the school to manage user accounts and application roles in its PostgreSQL database.

The authentication implementation uses:

- **Auth.js v5** — Authentication and session management.
- **Credentials provider** — Email-and-password sign-in.
- **Prisma** — Database access.
- **bcryptjs** — Password hashing and verification.
- **JWT sessions** — Session information used by the application.

## 2. Login and Logout

### Login

1. A user opens `/login`.
2. The user submits their email address and password.
3. Auth.js verifies the credentials against the stored account.
4. The submitted password is checked against the stored bcrypt hash.
5. On successful authentication, the application establishes a JWT-backed session.
6. The authenticated user's identifier and role are made available to server-side application code.

Invalid credentials must not grant access to protected pages or API operations.

### Registration

Public registration is available through `/register`.

Public registration creates a parent account. It does not allow a visitor to choose an administrative, teacher or bursar role. Privileged roles must be assigned through an authorized administrative process.

### Logout

Authenticated users can sign out through the dashboard account navigation. Signing out ends the authenticated session and returns the user to the public application experience.

## 3. User Roles

The application supports four roles:

| Role | Main responsibilities |
|---|---|
| `admin` | Administrative management of school records and permitted system configuration |
| `teacher` | Assigned students, assessments, marks, attendance and grading workflows |
| `parent` | Viewing information for linked children |
| `bursar` | Fee assessments, fee payments and payment history |

Permissions are enforced on the server. A role-specific navigation menu is a usability feature, not a security boundary.

## 4. Dashboard Access Rules

The dashboard protection layer checks authentication and role permissions before allowing access to dashboard routes.

The intended access rules include:

- Unauthenticated users must sign in before accessing protected dashboard pages.
- Administrators can access the administrative dashboard workflows.
- Teachers can access their teaching-related workflows.
- Parents are directed to their parent dashboard and cannot use teacher, bursar or administrative pages.
- Bursars are restricted to fee-related workflows.

The parent dashboard is served at `/dashboard`. Parent data is retrieved through the parent portal API using the authenticated parent's account identifier.

## 5. API Authorization

API Route Handlers independently authenticate and authorize requests before performing database operations.

Examples include:

- Student creation and management are restricted to authorized administrators.
- Teacher operations are limited to the teacher's assigned classes, streams and subjects.
- Parent portal queries are scoped to the authenticated parent rather than a parent identifier supplied by the browser.
- Fee operations are restricted to authorized administrative and bursar roles.
- Attendance administration is view-only where specified; administrators cannot create or update attendance records through that workflow.
- Parents and bursars do not have access to the teacher attendance workflow.

API authorization must remain in place even when the corresponding page or navigation item is hidden from a user.

## 6. Password and Session Security

- Passwords are stored as bcrypt hashes, not plaintext.
- Password verification is performed on the server.
- JWT session data includes the authenticated user's identifier and role.
- Sensitive database operations are performed server-side.
- Database credentials and authentication secrets are supplied through environment configuration and must not be committed to source control.
- User-supplied identifiers must not be trusted as proof of authorization.

## 7. Academic and Financial Access Controls

Authentication and role authorization work together with academic-period rules.

When an official academic calendar is configured:

- Academic and fee records can be created or modified only in the active academic year and active term.
- Closed historical academic years are read-only for every role.
- Future draft years cannot receive academic or fee records.
- Calendar changes are subject to administrative permissions and audit logging.

If the academic calendar has not yet been configured, the application preserves its existing behavior rather than blocking writes accidentally.

## 8. Security Responsibilities

Future changes to authentication or authorization must preserve the following principles:

1. Never rely solely on client-side role checks.
2. Validate and authorize every protected API operation.
3. Scope parent data to the authenticated parent account.
4. Restrict teacher data to assigned academic responsibilities.
5. Do not expose password hashes, secrets or private credentials in API responses.
6. Keep privileged role assignment out of public registration.
7. Review access rules whenever a new route, API endpoint or role is introduced.
