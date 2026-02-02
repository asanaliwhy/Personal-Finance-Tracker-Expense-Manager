# Personal Finance Tracker & Expense Manager

A comprehensive React + PHP + MySQL application for tracking personal finances, featuring visual reports, budget management, and PDF exports.

## Features

-   **Income & Expense Tracking**: Categorize and log daily transactions.
-   **Dashboard Analytics**: Visual breakdown of spending using Chart.js.
-   **PDF Export**: informative reports of your transaction history.
-   **Secure Authentication**: JWT-based login and registration.
-   **Responsive Design**: Modern UI that works on desktop and mobile.

## Tech Stack

-   **Frontend**: React (Vite), Chart.js, jsPDF, date-fns, Lucide React.
-   **Backend**: PHP (Native), MySQL.
-   **Authentication**: JWT.

## Setup Instructions

### Backend

1.  Create a MySQL database named `finance_tracker`.
2.  Import `db/schema.sql` to setup tables.
3.  Configure `api/config.php` with your DB credentials.
4.  Serve the `api` folder (e.g., `php -S localhost:8000`).

### Frontend

1.  Install dependencies: `npm install`.
2.  Run dev server: `npm run dev`.

## Why this is impressive

-   **Data Visualization**: Complex charts for financial insights.
-   **Export Functionality**: Real-world requirement implementation (PDF generation).
-   **Full Stack**: Complete integration from DB to UI.
