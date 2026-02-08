import axios from "axios";

const API = axios.create({
  baseURL: "https://hrms-lite-backend-e9xy.onrender.com/api"
});

export default API;

