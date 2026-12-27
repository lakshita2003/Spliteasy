# SplitEasy

**Split expenses. Stay friends.**

SplitEasy is a MERN stack expense-sharing application that helps friends, roommates, and groups track shared expenses and calculate settlements easily.

## Features

- Add and manage group members (2–6 people).
- Add expenses and select who paid.
- View expense history.
- Delete expenses.
- Automatically calculate total spending and equal shares.
- View individual balances.
- Calculate who owes whom.
- Store data in MongoDB so it persists after refreshing.

## Tech Stack

- **Frontend:** React, Vite, CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **ODM:** Mongoose

## Project Structure

```text
SplitEasy/
├── client/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── server/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/lakshita2003/Spliteasy.git
cd Spliteasy
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder using `.env.example` as a template.

Add your MongoDB connection string and port:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
node server.js
```

### 3. Set up the frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/people | Get all members |
| POST | /api/people | Add a member |
| DELETE | /api/people/:id | Delete a member |
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Live Demo

https://spliteasy-blue.vercel.app/

## Author

Lakshita Chaturvedi