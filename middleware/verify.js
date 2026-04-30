import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const verify = (req, res, next) => {
  try {
    const token = req.cookies.user_token;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export default verify;
