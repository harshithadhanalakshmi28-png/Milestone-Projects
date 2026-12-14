 import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

// Get all tasks
export const getTasks = async (params = {}) => {
    const response = await axios.get(API_URL, { params });
    return response.data.tasks;
};

// Get a single task
export const getTaskById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Add a new task
export const addTaskAPI = async (task) => {
    const response = await axios.post(API_URL, task);
    return response.data.task;
};

// Update an existing task
export const updateTaskAPI = async (id, task) => {
    const response = await axios.put(`${API_URL}/${id}`, task);
    return response.data.task;
};

// Delete a task
export const deleteTaskAPI = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

// Get task statistics
export const getTaskStats = async () => {
    const response = await axios.get(`${API_URL}/stats`);
    return response.data;
};