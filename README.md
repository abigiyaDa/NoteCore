# 📒 Mini Notion -- Full Stack Notes App

A full-stack note-taking application inspired by Notion.\
Users can register, login, create notes, and organize notes using tags.

------------------------------------------------------------------------

## 🛠️ Tech Stack

**Frontend** - React - TypeScript - Vite

**Backend** - Node.js - Express

**Database** - SQLite (better-sqlite3)

**Authentication** - JWT - bcrypt password hashing

------------------------------------------------------------------------

## 🚀 Features

-   ✅ User Registration & Login\
-   ✅ JWT Authentication\
-   ✅ Create / Edit / Delete Notes\
-   ✅ Tag System (Create, Assign, Remove Tags)\
-   ✅ Search Notes\
-   ✅ Dark Mode / Light Mode\
-   ✅ Protected Routes (Frontend + Backend)

------------------------------------------------------------------------

## 🏗️ Project Architecture

    Frontend (React + Vite)
            ↓ API Calls (Fetch)
    Backend (Express REST API)
            ↓
    SQLite Database (better-sqlite3)

------------------------------------------------------------------------

## 🧠 How The App Works

### 🔐 Authentication Flow

1.  User registers or logs in\
2.  Backend verifies credentials\
3.  Backend generates JWT token\
4.  Frontend stores token in localStorage\
5.  Token is sent in Authorization header for protected requests

------------------------------------------------------------------------

### 📝 Notes Flow

Each note belongs to a specific user.

Users can: - Create notes\
- Update notes\
- Delete notes\
- Search notes

------------------------------------------------------------------------

### 🏷️ Tag Flow

-   Tags are global (shared across notes)\
-   Notes can have multiple tags\
-   Tags are linked using a join table (`note_tags`)

------------------------------------------------------------------------

## 🗄️ Database Structure

### USERS

Stores login credentials.

-   id\
-   username (unique)\
-   password (hashed)

------------------------------------------------------------------------

### NOTES

Stores notes per user.

-   id\
-   user_id\
-   title\
-   content\
-   created_at\
-   updated_at

------------------------------------------------------------------------

### TAGS

Stores unique tags.

-   id\
-   name (unique)

------------------------------------------------------------------------

### NOTE_TAGS

Many-to-Many relationship between notes and tags.

-   note_id\
-   tag_id\
-   PRIMARY KEY (note_id, tag_id)

------------------------------------------------------------------------

## 🔧 Backend

### Tech Stack

-   Node.js\
-   Express\
-   better-sqlite3\
-   JWT Authentication\
-   bcrypt Password Hashing\
-   dotenv\
-   CORS

------------------------------------------------------------------------

### 📂 Backend Folder Structure

    src/
      controllers/
      routes/
      middleware/
      db/
      utils/
      server.js

------------------------------------------------------------------------

### 🔐 Authentication

-   Passwords are hashed using bcrypt\
-   JWT tokens are generated on:
    -   Register\
    -   Login\
-   Middleware verifies token and attaches `userId` to requests

------------------------------------------------------------------------

### 🌐 API Endpoints

#### Auth

    POST /auth/register
    POST /auth/login

#### Notes

    GET    /notes
    POST   /notes
    GET    /notes/:id
    PUT    /notes/:id
    DELETE /notes/:id
    GET    /notes/search?query=

#### Tags

    GET    /tags
    POST   /tags
    PUT    /tags/:id
    DELETE /tags/:id

#### Note Tags

    POST   /notes/:id/tags
    GET    /notes/:id/tags
    DELETE /notes/:id/tags/:tagId

------------------------------------------------------------------------
## 🧪 API Testing (REST Client)

The backend was tested with a REST client using the `note-app.rest` file.

Path (local): NoteCore/note-app.rest

------------------------------------------------------------------------

## 🎨 Frontend

### Tech Stack

-   React 19\
-   TypeScript\
-   Vite\
-   React Router\
-   Context API (Auth State)

------------------------------------------------------------------------

### 📂 Frontend Folder Structure

    src/
      api/
      components/
      context/
      pages/

------------------------------------------------------------------------

### 📄 Pages

#### 🔐 Login Page

-   User enters username + password\
-   Calls login API\
-   Stores JWT token

#### 📝 Register Page

-   Creates new account\
-   Automatically logs user in\
-   Creates default welcome note

#### 📚 Notes Page

-   Shows all user notes\
-   Search notes\
-   Navigate to editor\
-   Delete notes

#### ✏️ Note Editor Page

-   Create new notes\
-   Edit existing notes\
-   Add / Remove tags\
-   Create new tags

------------------------------------------------------------------------

### 🧩 Components

-   **Header** --- Navigation + Theme Toggle\
-   **NoteCard** --- Displays note preview\
-   **SearchBar** --- Search notes by title/content\
-   **TagChip** --- Displays tag with remove option\
-   **ProtectedRoute** --- Blocks access if user not logged in\
-   **ThemeToggle** --- Switch between Dark / Light mode

------------------------------------------------------------------------

## 🔌 Frontend API Layer

All API calls are centralized in:

    src/api/api.ts

Handles: - Auth requests\
- Notes requests\
- Tags requests\
- Token Authorization headers

------------------------------------------------------------------------

## 🌗 Theme Support

Supports: - Light Mode\
- Dark Mode

Uses CSS variables:

    --bg
    --card
    --text
    --border
    --accent

------------------------------------------------------------------------

## ▶️ Running The Project

### Backend

``` bash
cd mini-notion
npm install
npm run dev
```

Server runs on:

    http://localhost:5002

------------------------------------------------------------------------

### Frontend

``` bash
cd mini-notion-ui
npm install
npm run dev
```

Runs on:

    http://localhost:5173

------------------------------------------------------------------------

## 🔐 Environment Variables

### Backend `.env`

    JWT_SECRET=your_secret_here
    PORT=5002

------------------------------------------------------------------------

## 📦 Backend Dependencies

-   express\
-   better-sqlite3\
-   bcryptjs\
-   jsonwebtoken\
-   cors\
-   dotenv

------------------------------------------------------------------------

## 📦 Frontend Dependencies

-   react\
-   react-dom\
-   react-router-dom\
-   vite\
-   typescript

------------------------------------------------------------------------

## 📌 Future Improvements

-   Note sharing\
-   Rich text editor\
-   Tag filtering UI\
-   Pagination\
-   Deployment (Docker / Cloud)

------------------------------------------------------------------------

## 👨‍💻 Author

Built as a full-stack learning project.

**Abigiya Daniel**