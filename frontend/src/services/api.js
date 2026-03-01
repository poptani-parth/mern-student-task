import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/tasks",
});

export const getTasks = () => API.get("/");
export const addTask = (data) => API.post("/add", data);
export const updateTask = (id, data) => API.put(`/update/${id}`, data);
export const deleteTask = (id) => API.delete(`/delete/${id}`);