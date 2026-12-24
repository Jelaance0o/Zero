# Zero

Zero is a full-stack AI chat application with account registration, email verification, authenticated chat history, AI-generated responses, internet search, and responsive chat UI.

The repository contains two applications:

- `frontend/` - React 19 + Vite UI with Redux and Tailwind CSS
- `backend/` - Express + MongoDB API with Socket.IO, JWT authentication, LangChain, Gemini, Groq, Tavily, and Gmail OAuth

## Features

- User registration and login with JWT cookies
- Email verification through Gmail OAuth
- Protected chat routes
- Persistent chat and message history in MongoDB
- AI responses generated with Google Gemini
- AI-generated chat titles using Groq
- Internet search tool powered by Tavily
- Markdown-rendered AI responses with GitHub-flavored Markdown support
- Searchable chat sidebar, chat deletion, responsive layout, and animated UI
- Full-screen nebula dashboard artwork with balanced dark overlays
- Centered ZERO welcome screen and consistent dark-glass controls
- Transparent conversation area with responsive message layout
- Keyboard-friendly composer with no focus box when tabbing into the textarea
- Socket.IO server and client connection scaffold

## Tech Stack

### Frontend

- React 19
- Vite 7
- React Router
- Redux Toolkit
- Axios
- Socket.IO Client
- Tailwind CSS 4
- Framer Motion, GSAP, and tsparticles
- React Markdown and remark-gfm

### Backend

- Node.js with ES modules
- Express 5
- MongoDB with Mongoose
- JSON Web Tokens and bcrypt
- Socket.IO
- LangChain
- Google Gemini and Groq
- Tavily search
- Nodemailer with Gmail OAuth

## Project Structure

```text
Zero/
├── backend/
│   ├── server.js                 # HTTP server, Socket.IO, and database startup
│   ├── package.json
│   └── src/
│       ├── app.js                # Express middleware and routes
│       ├── config/               # MongoDB connection
│       ├── controllers/          # Auth and chat request handlers
│       ├── middlewares/          # JWT authentication
│       ├── models/               # User, Chat, and Message schemas
│       ├── routes/               # Auth and chat routes
│       ├── services/             # AI, search, and email integrations
│       ├── sockets/              # Socket.IO initialization
│       └── validators/           # Request validation
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── app/                  # App shell, routes, store, and styles
        └── features/
            ├── auth/             # Registration, login, auth API, and route guard
            └── chats/            # Chat UI, state, API, and socket client
```

## Prerequisites

- Node.js 20.19 or newer
- npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- API keys for Gemini, Groq, and Tavily
- Gmail OAuth credentials for registration emails

## Environment Configuration

Create `backend/.env` with the following variables:

```dotenv
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/zero
JWT_SECRET=replace-with-a-long-random-secret

GEMINI_API_KEY=your-gemini-api-key
GROQ_API_KEY=your-groq-api-key
TAVILY_API_KEY=your-tavily-api-key

GOOGLE_USER=your-email@gmail.com
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
GOOGLE_REFRESH_TOKEN=your-google-oauth-refresh-token
```

Create `frontend/.env`:

```dotenv
VITE_BASE_URL=http://localhost:3000
```

The current frontend Socket.IO client expects the backend at `http://localhost:3000`, so keep `PORT=3000` for local development.

> Never commit `.env` files or real credentials. The repository's `.gitignore` excludes them.

## Installation

Install dependencies separately for the backend and frontend:

```powershell
cd backend
npm install

cd ..\frontend
npm install
```

## Running Locally

Start the backend from `backend/`:

```powershell
npm run dev
```

This runs `server.js` with Nodemon. The API and Socket.IO server listen on `http://localhost:3000` when `PORT=3000` is set.

In a second terminal, start the frontend from `frontend/`:

```powershell
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

For a one-time backend process without Nodemon:

```powershell
node server.js
```

## Available Scripts

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the backend with Nodemon |
| `node server.js` | Start the backend directly |

The backend `npm start` script currently points to a non-existent root-level `server.js`; use `npm run dev` or `node server.js` from `backend/`.

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Application Flow

1. A user registers with a username, email, and password.
2. The backend creates a MongoDB user and sends an email verification link.
3. After verification, the user logs in.
4. The backend issues a one-hour JWT cookie.
5. Protected frontend routes call `/api/auth/get-me` to restore the session.
6. The chat page loads the user's saved chats and can open their messages.
7. Sending a message stores the user message, invokes the AI agent, and stores the AI response.
8. A new conversation receives a concise title generated by Groq.

The AI agent uses Gemini for responses. It has two tools:

- `searchInternet` - retrieves up-to-date web information through Tavily
- `getCurrentTime` - returns the current date and time in Asia/Kolkata

## API Overview

All API routes are prefixed with `/api`.

### Authentication

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a user and send a verification email |
| `GET` | `/api/auth/verify-email?token=...` | Public | Verify a user's email |
| `POST` | `/api/auth/login` | Public | Log in and set the JWT cookie |
| `GET` | `/api/auth/get-me` | Authenticated | Return the current user |

### Chats

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/chats/message` | Authenticated | Send a message and receive an AI response |
| `GET` | `/api/chats` | Authenticated | List the user's chats |
| `GET` | `/api/chats/:chatId/messages` | Authenticated | Retrieve messages for a chat |
| `DELETE` | `/api/chats/delete/:chatId` | Authenticated | Delete a chat and its messages |

The backend also exposes `GET /` as a health/status response.

## Development Notes

- CORS and Socket.IO are configured for `http://localhost:5173`.
- Authentication uses an HTTP cookie named `token`; frontend Axios requests use `withCredentials`.
- The backend currently uses hard-coded local verification and login URLs in email templates. Update those URLs if deploying or changing local ports.
- The Socket.IO server is initialized, but the current application does not yet emit or consume chat events through it; chat requests use the REST API.
- The dashboard artwork is loaded from an external Unsplash URL, so an internet connection is required for the full visual background.
- The textarea removes its browser focus outline for a cleaner dashboard appearance while retaining normal keyboard focus behavior for other controls.
- The backend's `npm start` script should be corrected before relying on it for production.
- The full frontend lint currently reports a pre-existing unused `motion` import in `frontend/src/features/auth/components/LoadingScreen.jsx`.

## Production Considerations

Before deploying:

- Replace hard-coded localhost URLs with environment-based frontend/backend URLs.
- Use secure cookie settings and HTTPS.
- Restrict CORS origins to the deployed frontend.
- Add a production-safe process manager and health checks.
- Add automated tests and CI.
- Add request rate limiting and stronger error handling.
- Rotate credentials and store secrets in a managed secret provider.
