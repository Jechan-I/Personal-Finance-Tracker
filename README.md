# FinTrack - Personal Finance Tracker

A complete personal finance tracker web application built with React, Zustand, React Router, and pure CSS3.

## Features

* **Dashboard:** Overview of balance, recent transactions, and expense breakdown.
* **Transactions:** Add, edit, delete, and filter income and expenses.
* **Reports:** Visualize income vs. expenses with charts.
* **Categories:** Manage custom spending categories.
* **Persistence:** All data saved to Local Storage.
* **Authentication:** Mock user login/logout.
* **Responsive:** Mobile-first design.
* **Theming:** Light/Dark mode toggle.

## Project Structure
fintrack/
├── .gitignore
├── index.html
├── package.json
├── README.md
├── vite.config.js
├── public/
│   └── favicon.ico
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    │   └── icons.svg
    ├── components/
    │   ├── auth/
    │   │   └── ProtectedRoute.jsx
    │   ├── charts/
    │   │   ├── BarChart.jsx
    │   │   ├── Chart.css
    │   │   └── PieChart.jsx
    │   ├── common/
    │   │   ├── Button.jsx
    │   │   ├── Common.css
    │   │   ├── Input.jsx
    │   │   ├── Modal.jsx
    │   │   ├── Select.jsx
    │   │   └── Toast.jsx
    │   ├── finance/
    │   │   ├── CategoryManager.jsx
    │   │   ├── Finance.css
    │   │   ├── TransactionForm.jsx
    │   │   └── TransactionList.jsx
    │   └── layout/
    │       ├── Header.jsx
    │       ├── Layout.css
    │       ├── Layout.jsx
    │       └── Sidebar.jsx
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── Login.jsx
    │   ├── Pages.css
    │   ├── Reports.jsx
    │   ├── Settings.jsx
    │   └── Transactions.jsx
    ├── stores/
    │   ├── authStore.js
    │   ├── financeStore.js
    │   └── uiStore.js
    ├── styles/
    │   ├── App.css
    │   ├── Reset.css
    │   └── Variables.css
    └── utils/
        ├── formatters.js
        └── helpers.js


## Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd fintrack
    ```

2.  **Install dependencies:**
    You will need Node.js installed.
    ```bash
    npm install
    ```

    **Key Dependencies:**
    * `react`
    * `react-dom`
    * `react-router-dom`: For client-side routing.
    * `zustand`: For global state management.

    You can install them manually:
    ```bash
    npm install react react-dom react-router-dom zustand
    ```

3.  **Install development dependencies:**
    ```bash
    npm install -D vite @vitejs/plugin-react
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## How It Works

* **State Management:** `zustand` is used for all global state.
    * `authStore.js`: Manages the mock user's authentication state.
    * `financeStore.js`: Manages all transactions, categories, and derived data (balance, reports). It uses `zustand/middleware/persist` to automatically save to Local Storage.
    * `uiStore.js`: Manages global UI state like modals and toasts.
* **Routing:** `react-router-dom` handles navigation. `ProtectedRoute.jsx` guards routes that require authentication.
* **Styling:** Pure CSS3 with CSS Variables for theming (see `styles/Variables.css`). No frameworks are used. Layouts are built with Flexbox and Grid.
* **Charts:** The `PieChart` and `BarChart` components are built from scratch using SVG elements, making them lightweight and customizable.