import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  phone: {
    type: String,
  },
  dob: {
    type: Date,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  kycType: {
    type: String,
    enum: ["bvn", "nin"],
    required: true,
  },
  kycID: {
    type: String,
    required: true,
  },
  bankCode: {
    type: String,
  },
  bankName: {
    type: String,
  },
  balance: {
    type: Number,
  },
  accountNumber: {
    type: String,
  },
  accountName: {
    type: String,
  },
  fintechId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Fintech",
  },
  accountId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const user = mongoose.model("User", userSchema);

export default user;
