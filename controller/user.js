import user from "../model/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import api from "../configs/api.js";

const registerUser = async (req, res) => {
  const { password, email, kycType, kycId } = req.body;

  try {
    if (!password || !email || !kycType || !kycId) {
      return res.status(400).json({
        message: "password, email, kycType and kycId are required",
      });
    }

    if (kycId.length !== 11) {
      return res.status(400).json({
        message: "kycId must be 11 digits",
      });
    }

    if (!["bvn", "nin"].includes(kycType.toLowerCase())) {
      return res.status(400).json({
        message: "kycType must be either 'bvn' or 'nin'",
      });
    }

    // check existing user
    const existingUser = await user.findOne({ kycID: kycId });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    let validationData;

    if (kycType === "bvn") {
      const response = await api.post("/api/validateBvn", { bvn: kycId });
      validationData = response.data;
    } else {
      const response = await api.post("/api/validateNin", { nin: kycId });
      validationData = response.data;
    }

    if (!validationData || validationData.success !== true) {
      return res.status(400).json({
        message: "Invalid KYC",
        error: validationData,
      });
    }

    const dob = validationData.data.dob;
    const name =
      validationData.data.firstName + " " + validationData.data.lastName;
    const phone = validationData.data.phone;

    const payload = {
      name,
      email,
      phone,
      password: await bcrypt.hash(password, 10),
      kycID: kycId,
      kycType: kycType.toLowerCase(),
      dob,
    };

    console.log("Payload:", payload);
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const accountRes = await api.post("/api/account/create", payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const accountData = accountRes.data;

    if (!accountData || !accountData.account) {
      return res.status(400).json({
        message: "Failed to create account",
        error: accountData,
      });
    }

    const account = accountData.account;

    const newUser = new user({
      name,
      email,
      phone,
      password: payload.password,
      kycID: kycId,
      kycType: kycType.toLowerCase(),
      dob: new Date(dob),
      accountNumber: account.accountNumber,
      bankCode: account.bankCode,
      bankName: account.bankName,
      balance: account.balance,
      fintechId: account.fintechId,
      accountId: account._id,
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      // accountData: accountData,
      data: newUser,
    });
  } catch (error) {
    console.log("REGISTER ERROR:", error.response?.data || error.message);

    res.status(500).json({
      message: "Internal server error",
      error: error.response?.data || error.message,
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const existingUser = await user.findOne({ email });
    if (!existingUser) {
      return res
        .status(400)
        .json({ message: "User with this email not found" });
    }
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      { id: existingUser._id, email: existingUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.cookie("user", token).status(200).json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export { registerUser, loginUser };
