# React + Laravel Starter

A clean development environment with two apps in one folder:

| Folder | Stack | Address |
| --- | --- | --- |
| `backend/` | Laravel API (PHP 8.3, MySQL) | http://127.0.0.1:8000 |
| `frontend/` | React (Create React App), Axios, React Router | http://localhost:3000 |

The only API route is `GET /api/ping`, which returns:

```json
{ "status": "ok", "message": "Laravel API is ready" }
```

The React page calls it on load and shows whether the connection works.

## Quick start

```bash
# Terminal 1 — Laravel
cd backend
php artisan serve --host=127.0.0.1 --port=8000

# Terminal 2 — React
cd frontend
npm start
```

Open http://localhost:3000.

For full Windows steps, `.env` notes, CORS, and troubleshooting, open
**[SETUP_GUIDE.html](./SETUP_GUIDE.html)** in a browser.
