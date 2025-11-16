const express = require("express");
const cors = require("cors");
const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Load contract address and ABI
let contractAddress = "";
let contractABI = [];

try {
  const deploymentInfo = JSON.parse(
    fs.readFileSync(path.join(__dirname, "contract-address.json"), "utf8")
  );
  contractAddress = deploymentInfo.address;
  contractABI = deploymentInfo.abi || [];
  
  if (contractABI.length === 0) {
    // Fallback: try to load ABI from compiled contract
    const artifactPath = path.join(__dirname, "../contracts/artifacts/contracts/TodoList.sol/TodoList.json");
    if (fs.existsSync(artifactPath)) {
      const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
      contractABI = artifact.abi;
    }
  }
} catch (error) {
  console.warn("Contract deployment info not found. Please deploy the contract first.");
}

// Initialize provider (defaults to localhost for development)
const providerUrl = process.env.PROVIDER_URL || "http://localhost:8545";
const provider = new ethers.JsonRpcProvider(providerUrl);

// Helper function to get contract instance
function getContract() {
  if (!contractAddress || contractABI.length === 0) {
    throw new Error("Contract not deployed. Please deploy the contract first.");
  }
  return new ethers.Contract(contractAddress, contractABI, provider);
}

// API Routes

// Get contract info
app.get("/api/contract/info", (req, res) => {
  try {
    res.json({
      address: contractAddress,
      abi: contractABI,
      providerUrl: providerUrl,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`Contract address: ${contractAddress || "Not deployed"}`);
});

