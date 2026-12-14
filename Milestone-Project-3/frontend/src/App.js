 import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AddTask from "./components/AddTask";
import TaskDashboard from "./components/TaskDashboard";
import EditTask from "./components/EditTask";

import {
    getTasks,
    addTaskAPI,
    updateTaskAPI,
    deleteTaskAPI,
    getTaskStats
} from "./components/service/apiService";

import "./App.css";

function App() {

    const [tasks, setTasks] = useState([]);
    const [stats, setStats] = useState({
        totalTasks: 0,
        pendingTasks: 0,
        inProgressTasks: 0,
        completedTasks: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch Tasks
    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data);
            setError("");
        } catch (error) {
            setError("Unable to load tasks from server.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch Statistics
    const fetchStats = async () => {
        try {
            const data = await getTaskStats();
            setStats(data);
        } catch (error) {
            console.error("Statistics error:", error);
        }
    };

    // Load Data When Application Starts
    useEffect(() => {
        fetchTasks();
        fetchStats();
    }, []);

    // Add Task
    const addTask = async (task) => {
        try {
            const newTask = await addTaskAPI(task);

            setTasks((prevTasks) => [...prevTasks, newTask]);

            await fetchStats();

            return newTask;

        } catch (error) {
            console.error("Add task error:", error);
            alert(error.response?.data?.message || "Unable to add task");
            throw error;
        }
    };

    // Delete Task
    const deleteTask = async (id) => {
        try {
            await deleteTaskAPI(id);

            setTasks((prevTasks) =>
                prevTasks.filter((task) => task._id !== id)
            );

            await fetchStats();

        } catch (error) {
            console.error("Delete task error:", error);
            alert(error.response?.data?.message || "Unable to delete task");
        }
    };

    // Update Task
    const updateTask = async (id, updatedTask) => {
        try {
            const result = await updateTaskAPI(id, updatedTask);

            setTasks((prevTasks) =>
                prevTasks.map((task) =>
                    task._id === id ? result : task
                )
            );

            await fetchStats();

            return result;

        } catch (error) {
            console.error("Update task error:", error);
            alert(error.response?.data?.message || "Unable to update task");
            throw error;
        }
    };

    return (
        <BrowserRouter>
            <div className="app">

                {error && <p>{error}</p>}

                <Routes>

                    <Route
                        path="/"
                        element={
                            <TaskDashboard
                                tasks={tasks}
                                deleteTask={deleteTask}
                                stats={stats}
                                loading={loading}
                            />
                        }
                    />

                    <Route
                        path="/addtask"
                        element={
                            <AddTask
                                addTask={addTask}
                            />
                        }
                    />

                    <Route
                        path="/edit/:id"
                        element={
                            <EditTask
                                tasks={tasks}
                                updateTask={updateTask}
                            />
                        }
                    />

                </Routes>

            </div>
        </BrowserRouter>
    );
}

export default App;