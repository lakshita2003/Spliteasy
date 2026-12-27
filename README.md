# SplitEasy

**Split expenses. Stay friends.**

SplitEasy is a MERN stack expense-sharing application that helps friends and roommates manage shared expenses and calculate who owes whom.

## Features

- Create a group with 2–6 members.
- Add shared expenses.
- Select the person who paid for each expense.
- View expense history.
- Delete expenses.
- Calculate total spending and equal shares.
- View individual balances.
- Generate a settlement summary.
- Store data in MongoDB so it persists after refreshing.

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
SplitEasy/
├── src/
├── public/
├── server/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/lakshita2003/Spliteasy.git
cd Spliteasy
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the server folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 5. Start the backend

From the server folder:

```bash
node server.js
```

### 6. Start the frontend

Open another terminal in the main project folder:

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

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