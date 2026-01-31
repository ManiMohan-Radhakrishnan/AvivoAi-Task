# AvivoAi-Task

# Avivo Task - Backend

This Node.js API for the User List application using Express and MySQL.

## Features

- **GET /users**: Fetches data from the MySQL database.
- **Database**: user list stored in MySQL.
- **Security**: Basic SQL injection prevention using parameterized queries (or ORM-like library features).

## Setup Instructions

1.  **Navigate to the backend directory:**

    ```bash
    cd backend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Database Setup:**

    - Ensure you have MySQL running.
    - Create a database (e.g., `avivo_task`).
    - Run the SQL script `schema.sql` to create the table and seed data.
      ```bash
      mysql -u root -p avivo_task < schema.sql
      ```

4.  **Configuration:**

    - Rename `.env.example` to `.env`.
    - Update `DB_HOST`, `DB_USER`, `DB_PASSWORD` with your MySQL credentials.

5.  **Run the Server:**
    ```bash
    npm start
    # or for development
    npm run dev
    ```
    The server runs on `http://localhost:3000` by default.

## API Endpoints

- `GET /users`: Returns a list of users.

<!-- ------------------------------------------------------------------------------------------------ -->

# Avivo Task - Frontend

React frontend User List application, built with Vite and Chakra UI.

## Features

- **User List**: Displays users fetched from the API.

- **Search**: Filter users by Name, Company, Role, or Country.
- **Refresh**: Reload the user list from the API.

- **Add User**: Adds a simulation user to the local state.
- **Delete User**: Removes a user from the local view.

- **ReUse Component**: added

- **Toast Notification**: added

- **Pagination**: added

- **User Detail Modal**: added

- **Debounce**: added

- **Redux**: added

- **Chakra UI**: added

- **Framer Motion**: added

## Setup Instructions

1.  **Navigate to the frontend directory:**

    ```bash
    cd frontend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

4.  **Open in Browser:**
    Navigate to `http://localhost:5173` (or the port shown in the terminal).

## Tech Stack

- React
- Vite
- Axios
- Chakra UI
- framer-motion
