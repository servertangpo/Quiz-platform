# QuizForge — Node.js + MongoDB Full Stack

## Project Structure
```
quizforge/
├── server/
│   ├── server.js          ← Main Express server
│   ├── models/
│   │   ├── User.js        ← User schema
│   │   ├── Quiz.js        ← Quiz schema
│   │   └── Result.js      ← Result schema
│   ├── routes/
│   │   ├── auth.js        ← Login/Register APIs
│   │   ├── quizzes.js     ← Quiz CRUD APIs
│   │   └── results.js     ← Result APIs
│   └── middleware/
│       └── auth.js        ← JWT middleware
├── public/
│   └── index.html         ← Frontend (HTML/CSS/JS)
├── .env                   ← Config (don't share!)
└── package.json
```

## ⚡ Setup in 4 Steps

### Step 1 — Install Node.js & MongoDB
- Node.js: https://nodejs.org (v18+)
- MongoDB: https://www.mongodb.com/try/download/community

### Step 2 — Install Dependencies
```bash
cd quizforge
npm install
```

### Step 3 — Start MongoDB
```bash
# Windows
mongod

# Mac/Linux
brew services start mongodb-community
```

### Step 4 — Start Server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Open: http://localhost:5000

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |

### Quizzes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/quizzes | Get all active quizzes |
| GET | /api/quizzes/my | Teacher's own quizzes |
| GET | /api/quizzes/:id | Single quiz |
| POST | /api/quizzes | Create quiz (teacher) |
| PUT | /api/quizzes/:id | Update quiz (teacher) |
| DELETE | /api/quizzes/:id | Delete quiz (teacher) |

### Results
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/results | Submit quiz result |
| GET | /api/results/leaderboard | Top scores |
| GET | /api/results/my | Student's own results |
| GET | /api/results/all | All results (teacher) |

---

## Environment Variables (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quizforge
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```
