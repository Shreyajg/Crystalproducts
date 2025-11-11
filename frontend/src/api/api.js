import axios from 'axios';

const API = axios.create({
  baseURL: "http://localhost:8000/api/v1/home", // your backend base URL
});

export const getAllProducts = () => API.get("/");
export const getProductById = (id) => API.get(`/${id}`);