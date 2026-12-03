LOST AND FOUND UIB — STATIC LOCAL PREVIEW
==========================================

This is a standalone HTML/CSS/JavaScript preview so you can inspect the UI before integrating it into Laravel.

IMPORTANT:
- This is a frontend prototype only.
- It does NOT use Laravel, PHP, MySQL, or a real authentication system.
- Demo reports are stored in the browser's localStorage.
- Demo admin login is only for preview. It is not secure and must never be used in production.
- Bootstrap 5 and Google Fonts load from CDN, so an internet connection is needed for those external assets.

HOW TO RUN WITH XAMPP:
1. Extract this ZIP.
2. Copy the folder "lost-and-found-preview" into:
   C:\xampp\htdocs\
3. Start Apache in XAMPP Control Panel.
4. Open this address in your browser:
   http://localhost/lost-and-found-preview/
5. Open the admin preview:
   http://localhost/lost-and-found-preview/admin/login.html

DEMO ADMIN LOGIN:
Email    : admin@uibi.ac.id
Password : admin123

AVAILABLE PREVIEW PAGES:
- index.html             Public home
- reports.html           Report list and search/filter
- create.html            Create lost/found report (with image preview)
- detail.html?id=...     Report detail
- admin/login.html       Demo admin login
- admin/index.html       Admin dashboard
- admin/reports.html     Admin report management
- admin/detail.html?id=  Admin report detail and status update

TRY THE FLOW:
1. Open the public home page.
2. Click "Buat Laporan".
3. Fill in the reporter and item details, then submit.
4. The new report appears in the report list and admin dashboard.
5. Sign in to the admin preview using the demo credentials.
6. Open a report and change its status to RESOLVED.
7. Use the mobile-width browser view to test the responsive layout and hamburger menu.

When you are ready, the static pages can be used as a visual reference while implementing the real Laravel Blade views, routes, controllers, database, and authentication.
