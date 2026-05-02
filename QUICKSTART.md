# QUICK START GUIDE

## 1️⃣ DATABASE SETUP (One-time)

### Option A: Using psql command line

```bash
psql -U postgres
```

Then paste the SQL commands from `setup.sql`:

```sql
CREATE DATABASE leadsdb;
\c leadsdb
CREATE TABLE leads (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  source VARCHAR(50),
  status VARCHAR(50) DEFAULT 'Interested',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Option B: Using pgAdmin (GUI)
- Open pgAdmin
- Right-click on Databases → Create → Database
- Name it `leadsdb`
- Run the SQL from `setup.sql` in the Query Tool

---

## 2️⃣ BACKEND SETUP & RUN

```bash
cd backend
npm install
npm start
```

✅ Server runs on: http://localhost:5000

---

## 3️⃣ FRONTEND SETUP & RUN (New Terminal)

```bash
cd frontend
npm install
npm start
```

✅ Frontend opens at: http://localhost:3000

---

## 🧪 TESTING THE APP

1. Open http://localhost:3000 in your browser
2. Add a lead with:
   - Name: John Doe
   - Phone: 9876543210
   - Source: Call
3. Click "Add Lead"
4. Test updating status buttons
5. Test delete functionality

---

## 📝 API ENDPOINTS (Testing with cURL/Postman)

### Add Lead
```bash
curl -X POST http://localhost:5000/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"John","phone":"9876543210","source":"Call"}'
```

### Get All Leads
```bash
curl http://localhost:5000/leads
```

### Update Status
```bash
curl -X PUT http://localhost:5000/leads/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"Converted"}'
```

### Delete Lead
```bash
curl -X DELETE http://localhost:5000/leads/1
```

---

## ⚙️ CONFIGURATION

### Backend Database Credentials
Edit `backend/db.js`:
```javascript
const pool = new Pool({
  user: 'postgres',      // Your PostgreSQL username
  password: 'password',  // Your PostgreSQL password
  database: 'leadsdb',
  host: 'localhost',
  port: 5432
});
```

### Frontend API URL
Edit `frontend/src/App.js`:
```javascript
const API_URL = 'http://localhost:5000';
```

---

## 🚀 PRODUCTION DEPLOYMENT

### Backend (Heroku)
```bash
cd backend
git init
git add .
git commit -m "Initial commit"
heroku create your-app-name
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy 'build' folder to Vercel/Netlify
```

---

## 📋 PROJECT COMPLETE CHECKLIST

- ✅ Database created (`leadsdb`)
- ✅ Leads table created with columns (id, name, phone, source, status)
- ✅ Backend Express server with CORS enabled
- ✅ All 4 REST APIs implemented (POST, GET, PUT, DELETE)
- ✅ React component with hooks (useState, useEffect)
- ✅ Form with validation
- ✅ Lead cards with status and delete buttons
- ✅ Axios API integration
- ✅ Responsive CSS design
- ✅ Error handling

---

## 🐛 COMMON ISSUES & SOLUTIONS

### "Cannot connect to database"
- Check PostgreSQL is running
- Verify database credentials in `db.js`
- Run: `psql -U postgres -d leadsdb -c "SELECT 1;"`

### "Port 5000 already in use"
- Kill the process: `lsof -i :5000` then `kill -9 <PID>`
- Or use a different port in `server.js`

### "Frontend can't reach backend"
- Check backend is running on http://localhost:5000
- Check CORS is enabled in Express
- Browser console should show network requests

### "Cannot find module 'express'"
- Run `npm install` in the backend directory
- Verify `package.json` exists

---

## 📚 LEARNING RESOURCES

- Express.js: https://expressjs.com/
- PostgreSQL: https://www.postgresql.org/docs/
- React Hooks: https://react.dev/reference/react
- Axios: https://axios-http.com/

---

Enjoy! 🎉
