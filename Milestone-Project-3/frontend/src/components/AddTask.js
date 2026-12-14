 import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AddTask({ addTask }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [priority, setPriority] = useState("Medium");
    const [dueDate, setDueDate] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!title.trim()) {
            alert("Task title is required");
            return;
        }

        const newTask = {
            title: title.trim(),
            description: description,
            status: status,
            priority: priority,
            dueDate: dueDate || null
        };

        try {
            await addTask(newTask);
            navigate("/");
        } catch (error) {
            console.error("Task creation failed:", error);
        }
    };

    return (
        <div>
            <h1>Task Manager App</h1>

            <h2>Add Task</h2>

            <form className="basic-form" onSubmit={handleSubmit}>

                <label>Task Title</label>

                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />

                <br />

                <label>Task Description</label>

                <input
                    type="text"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />

                <br />

                <label>Task Status</label>

                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <br />

                <label>Task Priority</label>

                <select
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <br />

                <label>Task Due Date</label>

                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                />

                <br />

                <button type="submit">Add Task</button>

            </form>
        </div>
    );
}

export default AddTask;