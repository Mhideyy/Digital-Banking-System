import axios from "axios";
import { loginFintech } from "../controller/fintech.js";
const api = axios.create({
  baseURL: "https://nibssbyphoenix.onrender.com/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
