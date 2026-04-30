import express from "express";
import { loginFintech } from "../controller/fintech.js";
const routes = express.Router();

routes.post("/login", loginFintech);
// routes.get("/accounts", getAllAccounts);
export default routes;
