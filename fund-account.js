const { ethers } = require("ethers");

// Hardhat test account with 10,000 ETH
const FUNDER_PRIVATE_KEY = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
const PROVIDER_URL = "http://127.0.0.1:8545";

async function fundAccount(recipientAddress, amount = "10.0") {
  try {
    const provider = new ethers.JsonRpcProvider(PROVIDER_URL);
    const funder = new ethers.Wallet(FUNDER_PRIVATE_KEY, provider);
    
    console.log(`💰 Funding account: ${recipientAddress}`);
    console.log(`📤 Sending ${amount} ETH from: ${funder.address}`);
    
    const tx = await funder.sendTransaction({
      to: recipientAddress,
      value: ethers.parseEther(amount),
    });
    
    console.log(`⏳ Transaction hash: ${tx.hash}`);
    console.log(`⏳ Waiting for confirmation...`);
    
    await tx.wait();
    
    console.log(`✅ Successfully sent ${amount} ETH to ${recipientAddress}`);
    console.log(`📊 Transaction confirmed: ${tx.hash}`);
    
    // Check balance
    const balance = await provider.getBalance(recipientAddress);
    console.log(`💰 New balance: ${ethers.formatEther(balance)} ETH`);
    
  } catch (error) {
    console.error("❌ Error:", error.message);
    if (error.message.includes("insufficient funds")) {
      console.log("💡 Tip: Make sure the Hardhat node is running");
    }
  }
}

// Get recipient address from command line argument
const recipientAddress = process.argv[2];
const amount = process.argv[3] || "10.0";

if (!recipientAddress) {
  console.log("📋 Usage: node fund-account.js <YOUR_METAMASK_ADDRESS> [AMOUNT_IN_ETH]");
  console.log("\nExample:");
  console.log("  node fund-account.js 0x1234567890123456789012345678901234567890");
  console.log("  node fund-account.js 0x1234567890123456789012345678901234567890 5.0");
  console.log("\n💡 To get your MetaMask address:");
  console.log("   1. Open MetaMask");
  console.log("   2. Click on your account name/icon");
  console.log("   3. Copy the address (it starts with 0x)");
  process.exit(1);
}

fundAccount(recipientAddress, amount);

