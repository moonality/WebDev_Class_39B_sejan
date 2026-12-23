# SmartCal — Cook smarter. Waste less.

SmartCal is a responsive food waste reduction web application for households. It helps people keep track of what is in their fridge, freezer and pantry, warns them before food expires and suggests recipes that use up near-expiry ingredients, so they save money and cut down on food waste.

## Project Scope — Backend API and Frontend Development

This stage builds the SmartCal backend API on top of an organised middleware layer, and a React frontend that connects to it. Users can register, log in and manage their own pantry, get expiry colour coding, receive waste-saving recipe suggestions and view their savings and environmental impact.

### Technologies Used

- **Frontend:** React, Vite, JavaScript, Tailwind CSS and React Router
- **Backend:** Node.js and Express 5
- **Database:** PostgreSQL
- **Authentication:** JWT, httpOnly cookies and bcrypt password hashing
- **Development tools:** Git, GitHub, Postman and pgAdmin

### Deliverables

#### Backend Middleware

The backend middleware is organised under `backend/src/middleware/`:

| File | Purpose |
|---|---|
| `auth.js` | Checks the login cookie, verifies the JWT and loads the current user |
| `logger.js` | Logs incoming HTTP requests |
| `notFound.js` | Handles requests to undefined API routes |
| `errorHandler.js` | Provides centralised error handling, including invalid JSON and invalid dates |

#### Backend API

All routes except health, register and login require a logged-in user.

| Area | Routes | Purpose |
|---|---|---|
| Auth | `/api/auth/register`, `/login`, `/logout`, `/me`, `/preferences` | Accounts, sessions and dietary preferences |
| Catalog | `/api/catalog` | Master ingredient dictionary with default shelf life |
| Inventory | `/api/inventory`, `/expiring`, `/bulk`, `/:id/consume`, `/:id/discard` | Pantry items, expiry alerts and scanner results |
| Recipes | `/api/recipes/suggestions`, `/saved`, `/:id/save`, `/:id/cook` | Waste-saving recipe suggestions and cooking |
| Analytics | `/api/analytics` | Food rescued, money saved and CO2 avoided |

Key backend features:

- **Automatic expiry dates:** each item gets an expiry date from its ingredient and storage zone (pantry, fridge, freezer or countertop).
- **Freshness colours:** red for 1 day or less, yellow for 2 to 4 days and green for more than 4 days.
- **Recipe ranking:** recipes that use ingredients closest to expiry score highest, and missing ingredients lower the score.
- **Dietary filtering:** suggestions respect the user's preferences such as vegan, gluten-free and halal.
- **Safe cooking:** cooking a recipe removes its ingredients from the pantry, earliest expiry first, inside a database transaction.

#### Database

The PostgreSQL database and tables are created automatically when the server starts, along with a starter ingredient catalog and recipes.

| Table | Purpose |
|---|---|
| `users` | Accounts, hashed passwords and dietary preferences |
| `catalog` | Ingredients, shelf life per storage zone, cost and CO2 estimates |
| `inventory_items` | Each user's pantry items, quantities and expiry dates |
| `recipes` and `recipe_ingredients` | Recipes and the ingredients they need |
| `recipe_saved` | Recipes a user has saved and rated |
| `usage_log` | Records of food consumed or thrown away, used for analytics |

#### Backend Structure

```text
backend/
  server.js
  src/
    config/
    controllers/
    data/
    middleware/
    models/
    routes/
    scripts/
    utils/
```

#### Frontend Development

The React frontend follows a component-based structure to improve maintainability and code organisation.

Implemented pages and components include:

- **Landing Page:** Introduces SmartCal with a hero section, features and how it works.
- **How It Works:** Explains the four steps (Add, Track, Cook, Save), what the current build supports, and that SmartCal is a student project with estimated figures.
- **Login Page:** Logs the user in through the backend and shows server errors.
- **Registration Page:** Creates an account, with validation for name, email and matching passwords, and requires the user to accept the Terms and Conditions.
- **Forgot Password:** Provides a frontend demonstration of the password recovery screen. It validates the email address, but no password reset email is sent.
- **Terms and Conditions:** Explains how SmartCal may be used, that expiry dates and savings figures are estimates, food safety and dietary notes, and how account data is handled.
- **Dashboard:** A protected page with the pantry list, freshness badges, an add ingredient form, recipe suggestions with a Cook button, impact statistics and dietary preferences.
- **Not Found Page:** Handles unknown routes.
- **Navigation and Footer:** Provides consistent navigation and branding, switches between login and logout links, and links to the Terms and Conditions.
- **Reusable UI Components:** Includes buttons, cards, form fields, a password field and alerts.

#### Frontend Structure

```text
frontend/
  public/
  src/
    api/
    components/
      auth/
      dashboard/
      landing/
      layout/
      ui/
    context/
    pages/
    utils/
    App.jsx
    main.jsx
    index.css
```

### Running the Project

#### Backend Setup

Make sure PostgreSQL is installed and running.

```bash
cd backend
npm install
cp .env.example .env
```

Configure the required database credentials and JWT secret in the `.env` file. A secure JWT secret can be generated with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start the backend:

```bash
npm run dev
```

The server creates the database and tables on first start and runs on port 8000.

#### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser. The frontend forwards `/api` requests to the backend on port 8000, so the login cookie works without extra CORS setup.

### Testing

The API can be tested in Postman. Log in once with `POST /api/auth/login` and Postman keeps the login cookie for later requests. Changes to the data can be checked in pgAdmin under `smartcal_db`, for example in the `inventory_items` and `usage_log` tables.

### Project Scope and Limitations

This stage delivers the core SmartCal workflow: accounts, pantry tracking, expiry colour coding, recipe suggestions and impact analytics.

The camera scanner, barcode reading, receipt OCR and AI-generated recipes described in the project report are outside the scope of this stage. The backend already provides a bulk endpoint, `/api/inventory/bulk`, that a scanner can call with detected items. Recipes currently come from a seeded database table, and the cost, weight and CO2 values are rough estimates.

Advanced features such as push notifications, automated grocery lists, macro balancing, meal-prep scaling and shared family pantries are outside the scope of this stage.