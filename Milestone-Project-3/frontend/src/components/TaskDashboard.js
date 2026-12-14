 import { useNavigate } from "react-router-dom";

function TaskDashboard({ tasks, deleteTask, stats, loading }) {

    const navigate = useNavigate();

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmDelete) {
            deleteTask(id);
        }
    };

    return (
        <div>

            <h1>Task Manager App</h1>

            <h2>Task Dashboard</h2>

            {/* All Tasks */}

            <h2>All Tasks</h2>

            {loading ? (

                <p>Loading tasks...</p>

            ) : tasks.length === 0 ? (

                <p>No tasks available. Add your first task!</p>

            ) : (

                <table>

                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Due Date</th>
                            <th>Created At</th>
                            <th>Updated At</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {tasks.map((task) => (

                            <tr key={task._id}>

                                <td>{task.title}</td>

                                <td>{task.description}</td>

                                <td>{task.status}</td>

                                <td>{task.priority}</td>

                                <td>
                                    {task.dueDate
                                        ? new Date(task.dueDate).toLocaleDateString()
                                        : "Not set"}
                                </td>

                                <td>
                                    {task.createdAt
                                        ? new Date(task.createdAt).toLocaleString()
                                        : "Not available"}
                                </td>

                                <td>
                                    {task.updatedAt
                                        ? new Date(task.updatedAt).toLocaleString()
                                        : "Not available"}
                                </td>

                                <td>

                                    <button
                                        onClick={() =>
                                            navigate(`/edit/${task._id}`)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(task._id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

            {/* Add Task Button */}

            <button onClick={() => navigate("/addtask")}>
                Add Task
            </button>

            {/* Task Statistics */}

            <h2>Task Statistics</h2>

            <div className="stats-container">

                <div>
                    <h3>Total Tasks</h3>
                    <p>{stats.totalTasks}</p>
                </div>

                <div>
                    <h3>Pending</h3>
                    <p>{stats.pendingTasks}</p>
                </div>

                <div>
                    <h3>In Progress</h3>
                    <p>{stats.inProgressTasks}</p>
                </div>

                <div>
                    <h3>Completed</h3>
                    <p>{stats.completedTasks}</p>
                </div>

            </div>

        </div>
    );
}

export default TaskDashboard;