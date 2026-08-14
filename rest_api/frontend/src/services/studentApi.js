import axios from "axios";

const API = axios.create({
  // Use the Vite proxy in development and the current host in production.
  // Set VITE_API_BASE_URL when the API is hosted on a different origin.
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getStudents = () => API.get("/students");

export const createStudent = (student) =>
  API.post("/students", student);

export const updateStudent = (id, student) =>
  API.put(`/students/${id}`, student);

export const deleteStudent = (id) =>
  API.delete(`/students/${id}`);

export default API;
