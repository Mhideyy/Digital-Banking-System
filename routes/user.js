import express from "express";
import { registerUser, loginUser } from "../controller/user.js";
import verify from "../middleware/verify.js";

const routes = express.Router();

routes.post("/registerUser", registerUser);
routes.post("/loginUser", loginUser);
export default routes;
