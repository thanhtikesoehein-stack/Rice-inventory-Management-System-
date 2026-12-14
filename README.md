# Rice Inventory Management — Static HTML UI

Pure front-end mockup (HTML + Bootstrap 5, no PHP/backend, no server needed).
Built from the same ERD as the full app: products, categories, inventory,
stock movements, stock alerts, suppliers, purchase orders, sales, and users.

## How to view
Just open `login.html` (or any page) directly in your browser —
double-click the file, or drag it into a browser tab. No install, no server.

## Pages
- `login.html` — sign-in screen
- `index.html` — dashboard with stat cards, low-stock list, recent movements
- `categories.html` — rice categories table + add form
- `products.html` — products table + add form, search box
- `suppliers.html` — suppliers table + add form
- `inventory.html` — stock levels table with an "Adjust Stock" modal per row
- `stock_movements.html` — read-only movement log
- `stock_alerts.html` — low/out-of-stock alerts with acknowledge buttons
- `purchase_orders.html` — PO list + new-PO form
- `purchase_order_view.html` — PO detail with line items + "Receive" modal
- `sales.html` — record-sale form + recent sales table
- `users.html` — user accounts table + add form

## Notes
- All data shown is **sample/static** — forms and buttons don't actually
  save or change anything (no JavaScript logic wired in, since this is UI only).
- Uses Bootstrap 5 + Bootstrap Icons via CDN, so an internet connection is
  needed to load the styling correctly.
- The sidebar navigation links between pages work normally since they're
  just plain `<a href="...">` links to the other HTML files in this folder —
  keep all files together in the same directory.
- Want this wired up to a real database again? The earlier PHP + MySQL
  version (same layout) handles all the CRUD logic and can replace these
  static forms directly.


## Login (front-end demo)
- `auth.js` keeps the accounts in the browser and checks the login. Sample accounts: `admin` / `admin123`, `msantos` / `staff123`, `jcruz` / `staff123`.
- Every account has an Account Type: Admin or User. When adding an account, the Admin chooses which one. Only Admin accounts can see the Users page and add or delete users. User accounts don't see the Users link, and opening `users.html` sends them to the dashboard.
- Add User on the Users page creates a new account that can sign in straight away. Only accounts with status Active can sign in.
- Every page except `login.html` redirects to the login page when nobody is signed in. Logout clears the session.
- This is a demo: passwords are stored as plain text in the browser. In the PHP + MySQL version, check the login on the server and store passwords with `password_hash`.
