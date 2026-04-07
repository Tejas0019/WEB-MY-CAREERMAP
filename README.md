# WEBSITE Project

This workspace contains a static career-roadmap website with a Node.js backend for the todo feature.

## Project Structure

- `WEBSITE/` - main site pages, styles, images, and frontend scripts
- `WEBSITE/backend/` - Express + MongoDB backend for the todo API

## Requirements

- Node.js 18 or later
- MongoDB running locally, or a MongoDB Atlas connection string

## Run the Backend

1. Open a terminal in `WEBSITE/backend`
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in `WEBSITE/backend` if you want to override the default MongoDB connection:

   ```env
   MONGO_URL=mongodb://127.0.0.1:27017/todo-app
   ```

   You can also use `MONGODB_URI` instead of `MONGO_URL`.

4. Start the server:

   ```bash
   npm start
   ```

5. Open the app in your browser:

   - `http://localhost:3000/`

## API

- `GET /api/todos` - fetch all todos
- `POST /api/todos` - create a todo
- `PUT /api/todos/:id` - update a todo
- `DELETE /api/todos/:id` - delete a todo

## Notes

- The backend serves the static site from the `WEBSITE/` folder.
- If MongoDB is not running, the backend exits during startup and logs the connection error.