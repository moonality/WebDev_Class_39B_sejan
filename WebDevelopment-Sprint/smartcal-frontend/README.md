# SmartCal Frontend

React 19 + Vite + Tailwind CSS 4 + React Router frontend for SmartCal
(Cook smarter. Waste less.). It talks to the SmartCal backend (`smartcal-backend`).

## Run it
1. Start the backend first (`npm run dev` in `smartcal-backend`, port 8000).
2. Then here:
```bash
npm install
npm run dev
```
Open the address Vite prints (usually http://localhost:5173).

Vite proxies `/api` to `http://localhost:8000` (see `vite.config.js`), so the login
cookie works without any CORS setup. If your backend uses another port, change it there.

## Pages
- `/` landing page (hero, features, how it works)
- `/register` and `/login` call the backend and set the login cookie. Registering requires ticking the Terms and Conditions checkbox
- `/how-it-works` full guide to the four steps (Add, Track, Cook, Save)
- `/forgot-password` frontend demo of the password reset screen (validates the email, no reset email is sent)
- `/terms` Terms and Conditions page (linked from the register form and the footer)
- `/admin` (admin only) platform stats, user directory with role changes, and ingredient shelf-life editing
- `/dashboard` (login required): pantry with freshness colours, add ingredients,
  recipe suggestions with a Cook button, impact stats, dietary preferences

## Structure
```
src/
  api/          fetch wrapper (api.js)
  context/      AuthContext (user, login, register, logout)
  components/   layout, ui, auth, landing, dashboard
  pages/        Landing, HowItWorks, Login, Register, ForgotPassword, TermsAndConditions, Dashboard, AdminDashboard, NotFound
  utils/        Validators.js
```
