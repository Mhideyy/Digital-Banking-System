import express from "express";
import mongoose from "./configs/database.js";

import userRoutes from "./routes/user.js";
import fintechRoutes from "./routes/fintech.js";
// import accountRoutes from "./routes/account.js";

mongoose;

const app = express();

app.use(express.json());

app.use(userRoutes);
app.use(fintechRoutes);
// app.use(accountRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
