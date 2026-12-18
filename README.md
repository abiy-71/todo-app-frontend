# Todo App Frontend

A React-based frontend for a full-stack Todo application. It allows users to manage personal tasks through a simple interface, with user authentication and protected task management.

## Features

### User Authentication
- User registration and login.
- Form validation.
- Protected routes for authenticated users.
- Forgot password and password reset functionality.
- JWT-based authentication through the backend.

### Task Management
- Create new tasks.
- View and edit existing tasks.
- Delete tasks.
- Mark tasks as completed or active.
- Filter tasks by All, Active, and Completed.
- Clear completed tasks.
- Each user can manage their own tasks.

## Technologies Used

- **React 19** – Building the user interface.
- **JavaScript** – Application logic.
- **React Router DOM** – Client-side routing.
- **React Icons** – Icons.
- **UUID** – Unique identifiers.
- **CSS3** – Styling.
- **Vite** – Development server and build tool.
- **Fetch API** – Communicating with the backend REST API.

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── Components/
│   │   ├── AddTask.jsx
│   │   ├── EditTodo.jsx
│   │   ├── SingleTask.jsx
│   │   ├── TaskItem.jsx
│   │   ├── TaskItems.jsx
│   │   ├── Register.jsx
│   │   ├── Login.jsx
│   │   ├── ForgotPassword.jsx
│   │   └── ResetPassword.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A running instance of the Todo application backend

### Installation

1. Clone the repository:

```bash
git clone https://github.com/abiy-71/todo-app-frontend.git
```

2. Navigate to the project directory:

```bash
cd todo-app-frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint to check code |

## Backend Integration

This frontend communicates with a separate backend built using Node.js, Express.js, and MySQL.

The backend handles:
- User registration and login.
- Password hashing and authentication.
- JWT token generation and verification.
- Task creation, retrieval, updating, and deletion.
- Password reset functionality.

The frontend sends API requests to the backend and uses authentication tokens when accessing protected endpoints.

Make sure the backend is running and the frontend API configuration points to the correct backend URL.