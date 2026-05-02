# Lead Management System

A complete full-stack lead management application built with Node.js, Express, PostgreSQL, and React.

## Project Structure

```
lead-management/
 ├── backend/
 │   ├── server.js
 │   ├── db.js
 │   └── package.json
 │
 └── frontend/
     ├── package.json
     ├── public/
     │   └── index.html
     └── src/
         ├── App.js
         ├── App.css
         └── index.js
```

## Tech Stack

- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Frontend**: React (Functional Components with Hooks)
- **HTTP Client**: Axios
- **Styling**: CSS3

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Setup Instructions

### 1. Database Setup

First, create the PostgreSQL database and tables.

```sql
-- Create the database
CREATE DATABASE leadsdb;

-- Connect to the database
\c leadsdb

-- Create the leads table
CREATE TABLE leads (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  source VARCHAR(50),
  status VARCHAR(50) DEFAULT 'Interested',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Update the database credentials in `db.js` if needed:

```javascript
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'leadsdb',
  password: 'your_password', // Change this
  port: 5432,
});
```

Start the backend server:

```bash
npm start
```

The server will run on `http://localhost:5000`

### 3. Frontend Setup

Navigate to the frontend directory (in a new terminal):

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm start
```

The frontend will open at `http://localhost:3000`

## Features

### Backend REST APIs

- **POST /leads** - Add a new lead
  - Body: `{ name, phone, source }`
  - Returns: Created lead object

- **GET /leads** - Fetch all leads (latest first)
  - Returns: Array of all leads

- **PUT /leads/:id** - Update lead status
  - Body: `{ status: "Interested" | "Not Interested" | "Converted" }`
  - Returns: Updated lead object

- **DELETE /leads/:id** - Delete a lead
  - Returns: Deleted lead object

### Frontend Features

- Add new leads with name, phone, and source
- View all leads in a card-based layout
- Update lead status (Interested, Not Interested, Converted)
- Delete leads
- Form validation (name and phone required)
- Error handling and loading states
- Responsive design for mobile and desktop

## Validation

- **Name**: Required, non-empty
- **Phone**: Required, non-empty
- **Status**: Must be one of: "Interested", "Not Interested", "Converted"

## Error Handling

The application includes comprehensive error handling:
- Database connection errors
- Form validation errors
- API request errors
- Lead not found errors

## Future Enhancements

- User authentication
- Lead filtering and search
- Pagination
- Data export to CSV
- Email notifications
- Advanced analytics dashboard

## Troubleshooting

### Backend won't start
- Ensure PostgreSQL is running
- Check database credentials in `db.js`
- Verify port 5000 is available

### Frontend can't connect to backend
- Ensure backend is running on `http://localhost:5000`
- Check CORS is enabled in Express
- Verify API URL in `App.js`

### Database connection error
- Ensure PostgreSQL is installed and running
- Verify database name is `leadsdb`
- Check username and password

## License

ISC
