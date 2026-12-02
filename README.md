# Nova Employee Verification Portal (Prototype)

A mobile-first **React + Vite + Tailwind CSS** employee self-verification prototype built for **Renewal Rush 45K - Part D**. Designed with a clean black/neutral UI so employees can confirm or correct their personal and dependent roster details in ~2 minutes before HR submits the renewal roster to Nova.

> **Prototype & Privacy Notice**
> - Uses **synthetic dummy data only** (`employee_dummy_data.json`, records `DEMO1001`–`DEMO1030`).
> - Persists edits locally in browser `LocalStorage` (`nova_demo_roster_v2`) and does **not** connect to any real employee, HR, insurer, or medical database.
> - Collects **identity and dependent roster fields only** — never diagnoses, medical history, or treatment details.

---

## Key Features & Screens

1. **Welcome / Employee Home (`WelcomeScreen.jsx`)**
   - Clear renewal deadline headline: *"Your health coverage starts 1 April – check your details"*.
   - Primary **"Verify my details"** CTA, ~2-minute / 3-step checklist, and masked dummy employee ID (`DEMO-••04`).
   - Live demo team completion progress bar labelled `Demo Data`, plus a prototype-only session switcher (`DEMO1001`–`DEMO1030`) that never exposes other employees' personal fields.
2. **Personal Details — Step 1 of 3 (`PersonalDetailsScreen.jsx`)**
   - Editable dummy Employee ID, Full Name, Date of Birth (`YYYY-MM-DD`), 10-digit placeholder contact number, and Department.
   - Strict inline validation (required fields, calendar date validation, future-date prevention, 18–100 age bounds, 10-digit phone format, and duplicate ID protection).
3. **Dependents — Step 2 of 3 (`DependentsScreen.jsx`)**
   - Supports **0, 1, or multiple** `Spouse` and `Child` dependents.
   - Full inline add, edit, and remove flows, optional quick-fill sample spouse/child helpers, and inline validation.
4. **Review & Confirmation — Step 3 of 3 (`ReviewScreen.jsx`)**
   - Readable summary with section **Edit** links returning directly to Step 1 or Step 2.
   - Explicit confirmation checkbox required before saving to `LocalStorage` and generating a demo reference number (`NOVA-DEMO-...`).
5. **Team Progress / Social Proof (`TeamProgressScreen.jsx`)**
   - Dynamically updated org-wide completion percentage, Verified/Pending counts, department progress bars, and a non-shaming department leaderboard clearly labelled `Sample / Demo Data Only`.
6. **HR Admin View & CSV Export (`HrAdminScreen.jsx`)**
   - Filter records by `All`, `Verified`, or `Pending` and search by ID, name, or team.
   - **"Download corrected CSV"** exports an Excel-safe, RFC 4180-escaped UTF-8 CSV (with BOM, CRLF line endings, and zero decorative headers/footers).
   - **"Reset Demo Data"** restores the initial 30 synthetic records in `LocalStorage`.

---

## Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 19 + Vite 6** | Frontend application & fast HMR/build tooling |
| **Tailwind CSS v4** | Mobile-first responsive styling (black/neutral theme) |
| **Lucide React** | Accessible UI icons |
| **Browser `LocalStorage`** | Local persistence for demo submissions |
| **Native RFC 4180 CSV Utility** | Clean Excel-compatible CSV export (`src/utils/csvExport.js`) |
| **Node Test Runner (`node:test`)** | Unit tests for validation and CSV generation |

---

## CSV Export Schema

Each exported file uses **one row per covered person** (repeating employee details for each dependent) with these exact 10 columns:

| Column | Example (Fictional) |
| :--- | :--- |
| `employee_id` | `DEMO1004` |
| `employee_name` | `Aryan Gaur` |
| `employee_dob` | `1999-06-25` |
| `employee_contact` | `0000001004` |
| `person_type` | `Employee` / `Dependent` |
| `dependent_name` | `Rohan Singh` *(blank for Employee row)* |
| `relationship` | `Self` / `Spouse` / `Child` |
| `dependent_dob` | `1998-12-02` *(blank for Employee row)* |
| `verification_status` | `Verified` / `Pending` |
| `verified_at` | `2026-03-18T09:00:00.000Z` *(blank if Pending)* |

---

## Project Structure

```text
├── employee_dummy_data.json       # 30 synthetic demo employee records
├── employee_dummy_data_flat.csv   # Reference flat dummy CSV dataset
├── ONE_PAGE_WRITEUP.md            # Required 5-section proposal write-up
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── data/
│   │   └── demoData.js            # Initial roster builder & ID masking
│   ├── utils/
│   │   ├── csvExport.js           # RFC 4180 CSV builder & download trigger
│   │   ├── storage.js             # LocalStorage persistence & reference generator
│   │   └── validation.js          # Personal & dependent validation rules
│   └── components/
│       ├── Navbar.jsx
│       ├── StepIndicator.jsx
│       ├── WelcomeScreen.jsx
│       ├── PersonalDetailsScreen.jsx
│       ├── DependentsScreen.jsx
│       ├── ReviewScreen.jsx
│       ├── TeamProgressScreen.jsx
│       └── HrAdminScreen.jsx
└── tests/
    └── portal.test.mjs            # Unit tests for validation & CSV export
```

---

## Local Setup & Testing

```bash
# 1. Install dependencies
npm install

# 2. Run unit tests (validation & CSV export)
npm test

# 3. Start local development server
npm run dev

# 4. Build and preview production bundle
npm run build
npm run preview
```

Open `http://localhost:5173/` in your browser (test both mobile ~375px width and desktop).

---

## Deploying to Vercel

1. Push this repository to GitHub (`.gitignore` already excludes `node_modules/` and `dist/`).
2. Log in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository.
4. Keep the auto-detected **Vite** configuration:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**, then test the deployed `https://*.vercel.app` URL on a phone.

---

**Created by Aryan Gaur - Prototype developed - Employee Verification portal**
