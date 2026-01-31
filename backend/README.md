# Avivo Task - Backend

This is the Node.js API for the User List application, using Express and MySQL.

## Features
- **GET /users**: Fetches data from the MySQL database.
- **Database**:  user list stored in MySQL.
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
