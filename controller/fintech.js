import api from "../configs/api.js";
import dotenv from "dotenv";

dotenv.config();

export const loginFintech = async (req, res) => {
  try {
    const apiKey = process.env.apiKey;
    const apiSecret = process.env.apiSecret;
    console.log("API'S:", apiKey, apiSecret);

    const response = await api.post("/api/auth/token", {
      apiKey,
      apiSecret,
    });

    const data = response.data;
    const token = data.token;
    console.log("Received token:", token);
    if (!data) {
      return res.status(400).json({
        message: "Failed to authenticate Fintech",
        error: data,
      });
    }

    res.status(200).json({
      message: "login successful",
      response: data,
    });
  } catch (error) {
    console.log("REGISTER ERROR:", error.response?.data || error.message);
  }
};

// const getAllAccounts = async (req, res) => {
//   try {
//     const response = await api.get("/api/accounts", {
//       headers: {
//         Authorization: `Bearer ${req.headers.authorization}`,
//       },
//     });
//     res.status(200).json({
//       message: "Accounts retrieved successfully",
//       data: response.data,
//     });
//   } catch (error) {
//     console.log("REGISTER ERROR:", error.response?.data || error.message);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };
