require("dotenv").config();
const errorHandler = require("./middleware/errorMiddleware");

const cors = require("cors");

const express = require("express");
const connectDB = require("./config/db");

const app = express();
// Enable CORS
const corsOption = {
    origin: ["http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
};

app.use(cors(corsOption));

app.use(express.json({
    strict: true
}));


// Welcome Route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Task Manager Backend!",
        status: "Server is running"
    });
});

// Task Routes
app.use("/api/tasks", require("./routes/taskRoutes"));

// Handle Invalid Routes
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});

// Centralized Error Handling
app.use(errorHandler);


// Start Server After Database Connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
