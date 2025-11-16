const hre = require("hardhat");

async function main() {
  console.log("Deploying TodoList contract...");

  const TodoList = await hre.ethers.getContractFactory("TodoList");
  const todoList = await TodoList.deploy();

  await todoList.waitForDeployment();

  const address = await todoList.getAddress();
  console.log("TodoList deployed to:", address);
  console.log("Network:", hre.network.name);
  
  // Save deployment address and ABI to a file for backend use
  const fs = require("fs");
  const path = require("path");
  
  // Get ABI from artifacts
  const artifactPath = path.join(__dirname, "../artifacts/contracts/TodoList.sol/TodoList.json");
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  
  const deploymentInfo = {
    address: address,
    abi: artifact.abi,
    network: hre.network.name,
    timestamp: new Date().toISOString(),
  };
  
  fs.writeFileSync(
    "../backend/contract-address.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  
  console.log("Deployment info saved to backend/contract-address.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

