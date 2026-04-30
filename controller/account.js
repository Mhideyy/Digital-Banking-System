// import user from "../model/user.js";
// import api from "../configs/api.js";

// const transferFunds = async (req, res) => {
//   const { from, to, amount } = req.body;
//   const { id } = req.user;
//   try {
//     const user = await user.findById(id);
//     if (!user) {
//       return res.status(400).json({ message: "User not found" });
//     }
//     if (!from || !to || !amount) {
//       return res
//         .status(400)
//         .json({ message: "From account, to account and amount are required" });
//     }

//     const isBalanceSufficient = (await user.balance) >= amount;
//     if (!isBalanceSufficient) {
//       return res.status(400).json({ message: "Insufficient balance" });
//     }

//     const response = await api.post(
//       "/api/transfer",
//       {
//         from,
//         to,
//         amount,
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       },
//     );
//     if (!response.data || response.data.success !== true) {
//       return res
//         .status(400)
//         .json({ message: "Failed to transfer funds", error: response.data });
//     }

//     const balance = (await user.balance) - amount;
//     await user.updateOne({ balance });

//     const toUser = await user.findOne({ accountNumber: to });
//     if (toUser) {
//       const toBalance = (await toUser.balance) + amount;
//       await toUser.updateOne({ balance: toBalance });
//     }
//     return res
//       .status(200)
//       .json({ message: "Funds transferred successfully", data: response.data });
//   } catch (error) {
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };

// const getTransferStatus = async (req, res) => {
//   const { transactionId } = req.params;
//   try {
//     if (!transactionId) {
//       return res.status(400).json({ message: "Transaction ID is required" });
//     }
//     const response = await api.get(`/api/transaction/${transactionId}`);
//     if (!response.data || response.data.status !== true) {
//       return res.status(400).json({
//         message: "Failed to get transfer status",
//         error: response.data,
//       });
//     }
//     return res.status(200).json({
//       message: "Transfer status retrieved successfully",
//       data: response.data,
//     });
//   } catch (error) {
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };

// const getAccountBalance = async (req, res) => {
//   const { accountNumber } = req.params;
//   try {
//     if (!accountNumber) {
//       return res.status(400).json({ message: "Account number is required" });
//     }
//     const response = await api.get(`/api/account/balance/${accountNumber}`);
//     if (!response.data || response.data.status !== true) {
//       return res.status(400).json({
//         message: "Failed to get account balance",
//         error: response.data,
//       });
//     }
//     return res.status(200).json({
//       message: "Account balance retrieved successfully",
//       data: response.data,
//     });
//   } catch (error) {
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };

// export { getAccountBalance, transferFunds, getTransferStatus };
