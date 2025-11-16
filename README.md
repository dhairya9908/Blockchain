# 📋 Blockchain-Based Todo List DApp

A decentralized, immutable, and secure todo list application built on the Ethereum blockchain. This DApp ensures that all tasks are stored on the blockchain, providing transparency, security, and full ownership of data.

## ✨ Features

- 🔐 **Wallet-Based Authentication** - Connect using MetaMask wallet
- ➕ **Add Tasks** - Create new tasks stored on the blockchain
- ✏️ **Edit Tasks** - Update task content
- ✅ **Complete Tasks** - Mark tasks as completed
- 🗑️ **Delete Tasks** - Remove tasks from the blockchain
- 📱 **Responsive Design** - Works on mobile and desktop
- 🔒 **Immutable Storage** - All tasks are permanently stored on the blockchain
- 🌐 **Decentralized** - No central server controls your data

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MetaMask** browser extension - [Install](https://metamask.io/)

### New to this project?

👉 **Start here:** [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md) - Complete step-by-step guide from scratch

### One-Command Start

```bash
./start.sh
```

This will:
1. Install all dependencies
2. Compile smart contracts
3. Start local blockchain (Hardhat)
4. Deploy the smart contract
5. Start backend server (port 3001)
6. Start frontend server (port 3000)

### Start with Account Funding

To automatically fund your MetaMask account when starting:

```bash
./start.sh --fund YOUR_METAMASK_ADDRESS [AMOUNT]
```

Example:
```bash
./start.sh --fund 0xd2697a8824d5227eed286458bed1d50806009077 10
```

### Stop All Services

```bash
./stop.sh
```

## 📖 Usage

### 1. Start the Application

```bash
./start.sh
```

### 2. Set Up MetaMask

1. Install MetaMask browser extension
2. Add localhost network:
   - Network Name: `Localhost 8545`
   - RPC URL: `http://localhost:8545`
   - Chain ID: `1337`
   - Currency Symbol: `ETH`

### 3. Fund Your Account (if needed)

If you need test ETH:

```bash
node fund-account.js YOUR_METAMASK_ADDRESS [AMOUNT]
```

Example:
```bash
node fund-account.js 0xd2697a8824d5227eed286458bed1d50806009077 10
```

### 4. Use the DApp

1. Open `http://localhost:3000` in your browser
2. Click "Connect MetaMask Wallet"
3. Approve the connection
4. Start managing your tasks!

## 🏗️ Project Structure

```
Blockchain/
├── contracts/          # Solidity smart contracts
│   ├── contracts/       # Contract source files
│   ├── scripts/        # Deployment scripts
│   └── test/           # Contract tests
├── backend/           # Node.js/Express backend
│   └── server.js      # API server
├── frontend/          # React frontend
│   └── src/           # React components
├── start.sh           # Start all services
├── stop.sh            # Stop all services
└── fund-account.js     # Fund MetaMask account script
```

## 🔧 Manual Setup (Alternative)

If you prefer to run services separately:

### Install Dependencies

```bash
cd contracts && npm install && cd ..
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### Start Services

**Terminal 1 - Blockchain:**
```bash
cd contracts
npx hardhat node
```

**Terminal 2 - Deploy Contract:**
```bash
cd contracts
npm run deploy:local
```

**Terminal 3 - Backend:**
```bash
cd backend
npm start
```

**Terminal 4 - Frontend:**
```bash
cd frontend
npm run dev
```

## 📚 Smart Contract Functions

- `createTask(string memory _content)` - Create a new task
- `updateTask(uint256 _taskId, string memory _content)` - Update task content
- `toggleTask(uint256 _taskId)` - Toggle task completion
- `deleteTask(uint256 _taskId)` - Delete a task
- `getMyTasks()` - Get all tasks for the caller
- `getTask(uint256 _taskId)` - Get a specific task
- `getTaskCount()` - Get total task count

## 🐛 Troubleshooting

### Services won't start
- Make sure ports 3000, 3001, and 8545 are not in use
- Run `./stop.sh` first to clean up any existing processes

### MetaMask connection issues
- Ensure you're on "Localhost 8545" network
- Make sure MetaMask is unlocked
- Try refreshing the page

### Insufficient funds
- Run: `node fund-account.js YOUR_ADDRESS`
- Or use: `./start.sh --fund YOUR_ADDRESS`

### Contract not found
- Make sure the contract was deployed
- Check that `backend/contract-address.json` exists

## 🛠️ Technology Stack

- **Smart Contracts**: Solidity ^0.8.19
- **Blockchain Framework**: Hardhat
- **Backend**: Node.js, Express.js
- **Frontend**: React, Vite
- **Blockchain Interaction**: Ethers.js v6
- **Wallet**: MetaMask

## 📚 Documentation

- **[INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)** - Complete step-by-step setup guide from scratch
- **[TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)** - Comprehensive technical documentation
  - Why this project exists
  - Technology stack explained
  - Architecture and design decisions
  - How everything works together
- **[QUICK_START.txt](./QUICK_START.txt)** - Quick reference guide
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Common issues and solutions
- **[DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)** - Documentation index and guide

## 📝 License

MIT License - feel free to use this project for learning and development.

---

**Built with ❤️ for the decentralized web**
