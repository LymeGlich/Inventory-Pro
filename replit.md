# Inventory Pro

## Overview

Inventory Pro is a web-based inventory and sales management system. It provides a dashboard for tracking products (with stock levels and low-stock alerts), managing invoices, and generating Excel reports. The application uses a traditional multi-page architecture with a static HTML/CSS/JS frontend that communicates with a PHP API backend, backed by a PostgreSQL database. Python is used for report generation (Excel exports).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Technology**: Vanilla HTML, CSS, and JavaScript (no frontend framework)
- **Styling**: Bootstrap 5.3 via CDN for layout and components, with custom CSS in `style.css` for additional styling
- **Structure**: Single `index.html` page with a sidebar navigation (Dashboard, Products, Invoices, Reports) and a main content area showing product inventory and recent invoices
- **Data fetching**: `script.js` uses the Fetch API to call backend PHP endpoints (`/api/products.php`, `/api/invoices.php`) and renders HTML tables dynamically
- **Modals**: Bootstrap modals are used for adding products (referenced via `data-bs-toggle="modal"` and `data-bs-target="#addProductModal"`)

### Backend
- **API Layer**: PHP-based REST API endpoints expected at `/api/products.php` and `/api/invoices.php` — these files do not exist yet and need to be created
- **Report Generation**: Python script (`reports/generate_excel.py`) uses `pandas` and `psycopg2` to query the database and export product data to an Excel file at `public/reports/inventory_report.xlsx`
- **Entry point**: `main.py` exists but is currently a placeholder with no real functionality

### Database
- **Database**: PostgreSQL (connected via `DATABASE_URL` environment variable)
- **Expected Tables**:
  - `products` — columns include at minimum: `name`, `price`, `stock_quantity`, `low_stock_threshold` (inferred from frontend JS code)
  - `invoices` — structure not fully defined but referenced in frontend
- **Schema**: No migration files or schema definitions exist yet. The database schema needs to be created. Based on the frontend code, the products table should have columns for name (text), price (numeric), stock_quantity (integer), and low_stock_threshold (integer).

### Key Architectural Decisions

1. **PHP for API, Python for reports**: The API endpoints use PHP for serving JSON data to the frontend, while Python handles heavier data processing tasks like Excel report generation. This separation lets each language play to its strengths.

2. **No frontend framework**: The app uses vanilla JS with Bootstrap for simplicity. This keeps the stack lightweight but means DOM manipulation is done manually via innerHTML.

3. **PostgreSQL as the data store**: Connected via the `DATABASE_URL` environment variable. Both the PHP API and Python report scripts connect to the same database.

### What's Missing / Incomplete
- PHP API files (`/api/products.php`, `/api/invoices.php`) need to be created
- Database schema/migrations need to be created
- The `index.html` file is incomplete (missing closing tags, modal markup, and the add product modal)
- `script.js` is incomplete (the `fetchInvoices` function is cut off)
- No CRUD operations exist yet for products or invoices beyond the read endpoints
- The sidebar navigation links don't have routing or page-switching logic
- `main.py` is a placeholder and serves no functional purpose currently

## External Dependencies

### Database
- **PostgreSQL** — Primary data store, connected via `DATABASE_URL` environment variable

### Python Packages
- `pandas` — Used for data manipulation and Excel file generation
- `psycopg2` — PostgreSQL adapter for Python
- `openpyxl` — Required by pandas for `.xlsx` file writing (implicit dependency)

### Frontend CDN
- **Bootstrap 5.3** — CSS framework loaded from `cdn.jsdelivr.net`

### PHP
- PHP runtime required to serve the API endpoints
- A PHP PostgreSQL extension (like `pdo_pgsql` or `pg`) will be needed for database connectivity in the API layer