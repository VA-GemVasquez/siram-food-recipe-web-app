# 🍳 Siram – Recipe Collection

A full-stack web application for discovering, saving, and managing Filipino and Bicolano cooking recipes.

**Stack:** React + Vite · Express.js · PostgreSQL (Supabase) · Vercel

---

## Project Structure

```
siram/
├── client/          ← React frontend (Vite + Tailwind)
└── server/          ← Express REST API (Node.js + pg)
```

---

## Quick Start (Local Development)

### Prerequisites
- Node.js ≥ 18
- A Supabase project with PostgreSQL

### 1 – Clone & install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2 – Configure environment variables

**Server** (`server/.env`):
```env
DATABASE_URL=postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
PORT=3001
```

**Client** (`client/.env`):
```env
VITE_API_URL=http://localhost:3001/api
```

### 3 – Set up the database

1. Open your Supabase project → **SQL Editor**
2. Run `server/database/schema.sql`
3. Run `server/database/seed.sql`

### 4 – Start development servers

```bash
# Terminal 1 – Backend
cd server
npm run dev

# Terminal 2 – Frontend
cd client
npm run dev
```

Frontend: http://localhost:5173  
API: http://localhost:3001/api/health

---

## Database Schema

| Table | Key Columns |
|-------|-------------|
| `categories` | `id`, `name`, `description` |
| `recipes` | `id`, `recipe_name`, `category_id`, `difficulty`, `preparation_time`, `cooking_time`, `servings` |
| `ingredients` | `id`, `recipe_id`, `ingredient_name`, `quantity`, `unit` |
| `instructions` | `id`, `recipe_id`, `step_number`, `instruction` |

**Cascades:** Deleting a recipe automatically removes its ingredients and instructions.

---

##  REST API Endpoints

### Recipes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/recipes` | List all recipes (supports `?search=`, `?category=`, `?sort=`, `?page=`, `?limit=`) |
| GET | `/api/recipes/:id` | Get one recipe with ingredients & instructions |
| POST | `/api/recipes` | Create a recipe |
| PUT | `/api/recipes/:id` | Update a recipe |
| DELETE | `/api/recipes/:id` | Delete a recipe |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | List all categories with recipe counts |
| POST | `/api/categories` | Create a category |
| PUT | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete (only if no recipes use it) |

### Response Format
```json
{ "success": true, "message": "...", "data": {} }
{ "success": false, "message": "..." }
```

---

## Deployment

### Database (Supabase)
1. Create a Supabase project at https://supabase.com
2. Run `schema.sql` then `seed.sql` in the SQL Editor
3. Go to **Project Settings → Database** and copy the **Transaction pooler** connection string (port 6543)

### Backend (Vercel – project name: `server`)
```bash
cd server
vercel --prod
```

**Environment Variables in Vercel dashboard:**
```
DATABASE_URL = postgresql://postgres.[ref]:[password]@...pooler.supabase.com:6543/postgres
FRONTEND_URL = https://your-client.vercel.app
NODE_ENV     = production
```

### Frontend (Vercel – project name: `client`)
```bash
cd client
vercel --prod
```

**Environment Variables in Vercel dashboard:**
```
VITE_API_URL = https://your-server.vercel.app/api
```

> After deploying the frontend, go back and update `FRONTEND_URL` on the server deployment.

---

## Security

- **SQL injection protection** – All queries use parameterized `pool.query(sql, [params])`
- **Input validation** – Server-side validation on all POST/PUT endpoints
- **CORS** – Restricted to `FRONTEND_URL` only
- **Helmet** – HTTP security headers
- **Body size limit** – 2 MB maximum request body
- **ID validation** – Every `/:id` route validates positive integer before SQL
- **No secrets in frontend** – Database credentials never exposed to React
- **Environment variables** – `.env` is git-ignored; `.env.example` is committed

---

## UI Features

- Warm, food-inspired color palette (Siram brand colors)
- Responsive card grid layout
- Real-time search with debouncing
- Category filtering + sort controls
- Paginated recipe listing
- Dynamic ingredient & instruction rows in forms
- Live image URL preview
- Confirmation dialog before delete
- Toast notifications for CRUD actions
- Loading spinners and empty states
- Mobile-first responsive design

---

## Key Dependencies

**Client**
- `react` + `react-dom` ^18
- `react-router-dom` ^6
- `axios` ^1
- `lucide-react` (icons)
- `tailwindcss` ^3

**Server**
- `express` ^4
- `pg` (PostgreSQL client)
- `cors`, `helmet`
- `dotenv`

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

*Made with love for Filipino cuisine*
