// Controller for send logic
const { ethers } = require("ethers");
require("dotenv").config();

const provider = new ethers.JsonRpcProvider(
  process.env.ETH_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com"
);

exports.sendTransaction = async (req, res) => {
  try {
    const { fromPrivateKey, toAddress, amount } = req.body;

    if (!fromPrivateKey || !toAddress || !amount) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    if (!ethers.isAddress(toAddress)) {
      return res.status(400).json({ error: "Invalid toAddress" });
    }

    const wallet = new ethers.Wallet(fromPrivateKey, provider);
    const fromAddress = wallet.address;

    const balance = await wallet.provider.getBalance(fromAddress);
    const balanceInEth = ethers.formatEther(balance);

    if (parseFloat(balanceInEth) < parseFloat(amount)) {
      return res.status(400).json({
        error: `Insufficient balance. Current: ${balanceInEth} ETH, Required: ${amount} ETH`,
      });
    }

    const feeData = await provider.getFeeData();
    const gasLimit = 21000;

    const tx = await wallet.sendTransaction({
      to: toAddress,
      value: ethers.parseEther(amount.toString()),
      gasLimit: gasLimit,
      gasPrice: feeData.gasPrice,
    });

    const receipt = await tx.wait();

    res.json({
      txHash: tx.hash,
      blockNumber: receipt.blockNumber,
      gasUsed: receipt.gasUsed.toString(),
      from: fromAddress,
      to: toAddress,
      amount: amount,
    });
  } catch (err) {
    console.error("Transaction error:", err);

    // More specific error handling
    if (err.code === "INSUFFICIENT_FUNDS") {
      res
        .status(400)
        .json({ error: "Insufficient funds for transaction + gas fees" });
    } else if (err.code === "NONCE_EXPIRED") {
      res.status(400).json({ error: "Transaction nonce expired, try again" });
    } else if (err.code === "REPLACEMENT_UNDERPRICED") {
      res.status(400).json({ error: "Gas price too low" });
    } else {
      res.status(500).json({
        error: err.message || "Transaction failed",
        code: err.code,
        reason: err.reason,
      });
    }
  }
};
