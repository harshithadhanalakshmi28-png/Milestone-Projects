# Task Management System

A RESTful Task Management API built using Node.js, Express.js, and MongoDB.

## Features

- Create, view, update, and delete tasks.
- Track task status: Pending, In Progress, and Completed.
- Set task priority: Low, Medium, and High.
- Filter tasks by status and priority.
- Search tasks by title.
- Sort tasks by title, priority, creation date, update date, or due date.
- View task statistics.
- Validate task data.
- Handle invalid task IDs and missing tasks.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Installation

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   npm install

4. Create a `.env` file in the project root:

   PORT=5000
   MONGO_URI=mongodb://localhost:27017/TaskManagerDB

5. Make sure MongoDB is running.
6. Start the server:

   npm start

The API will run at:

http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome message |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get a task by ID |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Get task statistics |

## Filtering, Searching and Sorting

Examples:

- Filter by status: `/api/tasks?status=Pending`
- Filter by priority: `/api/tasks?priority=High`
- Search by title: `/api/tasks?search=MongoDB`
- Sort by title: `/api/tasks?sort=title`

You can also combine query parameters.

## Task Fields

- title: Required task title.
- description: Task description.
- status: Pending, In Progress, or Completed.
- priority: Low, Medium, or High.
- dueDate: Task due date.

## Project Structure

task-manager/
- config/
  - db.js
- controllers/
  - taskController.js
- models/
  - Task.js
- routes/
  - taskRoutes.js
- .env
- .env.example
- .gitignore
- package.json
- server.js

## AI Disclosure

AI assistance was used during development for learning, code guidance, debugging, and documentation. The project was reviewed and tested by the student.

## Author

Developed as part of the She Builds Full Stack Development Training Programme.
