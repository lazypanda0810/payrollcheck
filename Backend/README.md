# Payroll Verification Frontend

React + Vite frontend scaffold for an internal Payroll Verification System.

Features included in scaffold:
- Vite + React setup
- Tailwind CSS configuration
- React Router pages: Login, Dashboard, Verification Results, Settings
- Core components: Sidebar, Navbar, UploadCard, FilePreviewCard, VerificationProgress, VerificationTable, Employee modal, StatusBadge, ErrorAlert, DashboardStats, EmptyState
- Zustand simple store and Axios API placeholder
- Mock data sample

Getting started:

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

Notes:
- This is a frontend scaffold with mock data and UI. Backend integration (FastAPI) will be added later with `/upload`, `/verify`, `/results`, `/report` endpoints.
- I will implement more detailed behaviors (file drag & drop, progress animations, detailed modal comparisons, exports) next if you approve.

Backend integration
-------------------
To connect this frontend to a FastAPI backend (example endpoints: `POST /upload`, `POST /verify`, `GET /results`, `GET /report`):

1. Run your FastAPI backend locally (default expected at `http://localhost:8000`).
2. Set the frontend environment variable `REACT_APP_API_URL` to your backend base URL. For example, create a `.env` file at project root:

```bash
REACT_APP_API_URL=http://localhost:8000
```

3. Start the frontend:

```bash
npm install
npm run dev
```

4. Use the Upload panel to upload files; the UI will attempt to call the backend. If the backend is not reachable, the UI falls back to a local simulation.

Importing frontend from a GitHub repo
-----------------------------------
If you have an existing frontend in a GitHub repo (for example `https://github.com/OWNER/REPO`), you can import it into this workspace:

```bash
# in the workspace folder
git clone https://github.com/OWNER/REPO frontend-src
# copy files over, or inspect and merge
ls frontend-src
```

If you provided `https://github.com/lazypanda0810/payslip-checkup`, I attempted to fetch it but it returned 404 — please confirm the URL or grant access if it's private.

Notes about the export
----------------------
- Excel export uses SheetJS (`xlsx`) and creates a `Summary` and `Detailed` sheet with headers, filters, freeze pane, and row coloring by status. Some styling is best-effort depending on the viewer.

