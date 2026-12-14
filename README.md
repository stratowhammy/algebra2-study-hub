# Algebra 2 Modules 1–4 Practice, Diagnostic & Testing Portal

Full-stack Algebra 2 practice, diagnostic, and assessment portal covering **Modules 1 through 4** with strict zero-PII **5-digit numeric** student accounts (`10000`–`99999`), Teacher & multi-teacher Class administration, interactive manipulatives, Trophy Case (Gold/Silver/Bronze Cups + downloadable PNG Certificates), error-derived test review pointers, and CSV administration.

## Quick Start

```bash
cd "/Users/sean/Documents/Algebra 2/webapp"
npm install
npm start
```

Open `http://localhost:3000`.

### Login Roles
- **Student**: Enter any generated **5-digit account number** (`10000`–`99999`, digits only) and its generated password.
- **Teacher**: Created by Admin (username + password). Teachers can create classes, assign multiple teachers to a class, generate 5-digit student accounts for their classes, export account/password CSVs, view complete class stats and activity feeds, award/deduct points, and upload batch CSV points for students in their classes.
- **Admin**:
  - **Username**: `admin`
  - **Password**: `Algebra2Admin!` (override with `ADMIN_PASSWORD` env var, or change it inside the Admin Dashboard via **🔑 Admin Password**).

## Key Features
- **Modules 1–4 Categorized Reviews, Diagnostics & Practice Tests A/B**:
  - **Module 1**: Relations & Functions (3 categorized sections, 15-Q Diagnostic, 20-Q Test A & Test B)
  - **Module 2**: Linear Equations, Inequalities & Systems (3 categorized sections, 15-Q Diagnostic, 20-Q Test A & Test B)
  - **Module 3**: Quadratic Functions (preserves the Module 3 interactive applet wholesale + 15-Q Diagnostic + per-choice error pointers)
  - **Module 4**: Polynomials & Polynomial Functions (3 categorized sections, 14-Q Diagnostic, 14-Q Test A & Test B)
  - Zero questions taken verbatim from the Module PDFs; every MC choice is derived from a realistic student mistake with a prepared error pointer.
- **Privacy-First 5-Digit Numeric Student Accounts & Multi-Teacher Classes**:
  - Every student account is strictly a 5-digit number (`10000`–`99999`, no letters or symbols), enforced at the API and SQLite schema level.
  - Admin or Teachers generate 5-digit student account numbers + readable passwords and export them as CSV (`account_number,password,class_name,...`) for offline records.
  - Zero student names, emails, or personal info exist anywhere in the database or server.
  - Multiple teachers can be assigned to the same class; every assigned teacher has full access to view class stats, recent activity, student attempt histories, password resets, and CSV exports for that class (and cannot access classes they are not assigned to).
- **Trophy Case & Certificates**:
  - Completing each Section Review earns a downloadable PNG Certificate of Completion + Trophy Cup (**Gold** = 0 wrong, **Silver** = 1 wrong, **Bronze** = 2 wrong).
- **Points & Batch CSV Upload**:
  - Automatic points awarded for solved practice problems, review quizzes, trophy cups, diagnostics, and practice tests.
  - Admin and Teachers can adjust points manually or upload a CSV (Column A = 5-digit account number, Column B = `+`/`-` integer points).

## Verification

```bash
npm run verify:curriculum
npm run verify:api
```
