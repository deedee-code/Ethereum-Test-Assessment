// Controller for network logic (bonus)
const { ethers } = require("ethers");
require("dotenv").config();

const provider = new ethers.JsonRpcProvider(
  process.env.ETH_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com"
);

exports.getNetwork = async (req, res) => {
  try {
    const network = await provider.getNetwork();
    res.json({ chainId: network.chainId.toString(), name: network.name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
