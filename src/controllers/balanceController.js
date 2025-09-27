// Controller for balance logic
const { ethers } = require("ethers");
require("dotenv").config();

const provider = new ethers.JsonRpcProvider(
  process.env.ETH_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com"
);

exports.getBalance = async (req, res) => {
  try {
    const { address } = req.params;
    if (!ethers.isAddress(address)) {
      return res.status(400).json({ error: "Invalid Ethereum address" });
    }
    const balance = await provider.getBalance(address);
    res.json({ address, balance: ethers.formatEther(balance) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
