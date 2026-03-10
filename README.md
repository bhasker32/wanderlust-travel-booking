# WanderLust Travel Agency 🌍✈

A full-stack travel agency website built with **Node.js**, **Express**, and **MongoDB**.

## Features
- Browse travel packages with category filtering (Beach, Adventure, Honeymoon, Wildlife, City, Cultural)
- Book packages via a modal form (stored in MongoDB)
- View all submitted bookings
- Contact form with message storage
- Responsive design

## Tech Stack
| Layer    | Technology              |
|----------|------------------------|
| Backend  | Node.js + Express       |
| Database | MongoDB + Mongoose      |
| Frontend | Vanilla HTML/CSS/JS     |

## Project Structure
```
a6/
├── server.js          # Express app entry point
├── seed.js            # Database seeder
├── .env               # Environment variables
├── models/
│   ├── Package.js     # Travel package schema
│   ├── Booking.js     # Booking schema
│   └── Contact.js     # Contact message schema
├── routes/
│   ├── packages.js    # GET/POST/DELETE packages
│   ├── bookings.js    # GET/POST bookings
│   └── contacts.js    # GET/POST contacts
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## Setup & Run

### Prerequisites
- Node.js installed
- MongoDB running locally (`mongod`)

### Steps
```bash
# 1. Navigate to the project
cd a6

# 2. Install dependencies
npm install

# 3. Seed the database with sample packages
npm run seed

# 4. Start the server
npm start
```

Open **http://localhost:3000** in your browser.

## API Endpoints
| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| GET    | /api/packages       | Get all packages         |
| GET    | /api/packages?category=Beach | Filter by category |
| GET    | /api/packages/:id   | Get single package       |
| POST   | /api/packages       | Create a package         |
| DELETE | /api/packages/:id   | Delete a package         |
| GET    | /api/bookings       | Get all bookings         |
| POST   | /api/bookings       | Create a booking         |
| GET    | /api/contacts       | Get all contacts         |
| POST   | /api/contacts       | Submit a contact message |
