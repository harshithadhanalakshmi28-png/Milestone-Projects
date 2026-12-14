 import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getTaskById } from "./service/apiService";

function EditTask({ tasks, updateTask }) {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [priority, setPriority] = useState("Medium");
    const [dueDate, setDueDate] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchTask = async () => {

            try {
                let task = tasks.find((item) => item._id === id);

                if (!task) {
                    task = await getTaskById(id);
                }

                if (!task) {
                    setError("Task not found");
                    return;
                }

                setTitle(task.title || "");
                setDescription(task.description || "");
                setStatus(task.status || "Pending");
                setPriority(task.priority || "Medium");

                setDueDate(
                    task.dueDate
                        ? new Date(task.dueDate).toISOString().split("T")[0]
                        : ""
                );

            } catch (error) {
                console.error("Fetch task error:", error);
                setError("Unable to load task");
            } finally {
                setLoading(false);
            }

        };

        fetchTask();

    }, [id, tasks]);

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (!title.trim()) {
            alert("Task title is required");
            return;
        }

        const updatedTask = {
            title: title.trim(),
            description,
            status,
            priority,
            dueDate: dueDate || null
        };

        try {

            await updateTask(id, updatedTask);

            navigate("/");

        } catch (error) {
            console.error("Update failed:", error);
        }

    };

    if (loading) {
        return <h2>Loading task...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (

        <div>

            <h1>Task Manager App</h1>

            <h2>Edit Task</h2>

            <form onSubmit={handleSubmit}>

                <label>Task Title</label>

                <br />

                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />

                <br />
                <br />

                <label>Task Description</label>

                <br />

                <input
                    type="text"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />

                <br />
                <br />

                <label>Task Status</label>

                <br />

                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <br />
                <br />

                <label>Task Priority</label>

                <br />

                <select
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <br />
                <br />

                <label>Task Due Date</label>

                <br />

                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                />

                <br />
                <br />

                <button type="submit">Update Task</button>

                <button
                    type="button"
                    onClick={() => navigate("/")}
                >
                    Cancel
                </button>

            </form>

        </div>

    );

}

export default EditTask;