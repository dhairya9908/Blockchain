# 📋 Complete Installation Guide - From Scratch

This guide will help you set up and run the Blockchain Todo DApp from scratch, even if you've never worked with blockchain before.

## 📦 Prerequisites

Before starting, make sure you have these installed:

### 1. Node.js (Required)

**Check if you have Node.js:**
```bash
node --version
```

**If you don't have it or have an old version:**

- **Download Node.js:** Go to https://nodejs.org/
- **Install version 18 or higher** (LTS recommended)
- **Verify installation:**
  ```bash
  node --version  # Should show v18.x.x or higher
  npm --version   # Should show version number
  ```

### 2. MetaMask Browser Extension (Required)

- **Chrome/Edge:** https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn
- **Firefox:** https://addons.mozilla.org/en-US/firefox/addon/ether-metamask/
- **Brave:** Available in Chrome Web Store

**After installing:**
1. Create a new wallet or import existing one
2. **IMPORTANT:** Save your seed phrase securely
3. Complete the setup

### 3. Git (Optional, for cloning)

If you received the project as a ZIP file, you don't need Git. If it's a repository:
```bash
git --version
```

If not installed: https://git-scm.com/downloads

---

## 🚀 Step-by-Step Installation

### Step 1: Extract/Clone the Project

**If you have a ZIP file:**
1. Extract the ZIP file to a folder (e.g., `Desktop/Blockchain`)

**If you have a Git repository:**
```bash
git clone <repository-url>
cd Blockchain
```

### Step 2: Open Terminal/Command Prompt

**Windows:**
- Press `Win + R`, type `cmd`, press Enter
- Or use PowerShell
- Navigate to project folder: `cd path\to\Blockchain`

**Mac/Linux:**
- Open Terminal
- Navigate to project folder: `cd ~/Desktop/Blockchain`

### Step 3: Make Scripts Executable (Mac/Linux only)

```bash
chmod +x start.sh stop.sh
```

**Windows users:** Skip this step (scripts will work automatically)

### Step 4: Install Dependencies

The start script will do this automatically, but if you want to do it manually:

```bash
# Install root dependencies (for funding script)
npm install

# Install contract dependencies
cd contracts
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

**Or use the automated script:**
```bash
npm run install:all
```

---

## 🎯 Running the Project

### Method 1: One-Command Start (Recommended)

Simply run:
```bash
./start.sh
```

**Windows users:** Use Git Bash or WSL, or run:
```bash
bash start.sh
```

This will:
1. ✅ Install all dependencies
2. ✅ Compile smart contracts
3. ✅ Start local blockchain
4. ✅ Deploy smart contract
5. ✅ Start backend server
6. ✅ Start frontend server

**Wait for the message:** `✅ All services are running!`

### Method 2: Start with Auto-Funding

If you want to automatically fund your MetaMask account:

```bash
./start.sh --fund YOUR_METAMASK_ADDRESS [AMOUNT]
```

Example:
```bash
./start.sh --fund 0x1234567890123456789012345678901234567890 10
```

---

## 🔧 Setting Up MetaMask

### Step 1: Get Your MetaMask Address

1. Open MetaMask extension
2. Click on your account name/icon (top right)
3. Click to copy your address (starts with `0x`)
4. Save this address - you'll need it

### Step 2: Add Localhost Network

1. **Open MetaMask**
2. **Click the network dropdown** (top of MetaMask, usually shows "Ethereum Mainnet")
3. **Click "Add Network"** or "Add a network manually"
4. **Enter these exact details:**
   - **Network Name:** `Localhost 8545`
   - **RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `1337`
   - **Currency Symbol:** `ETH`
   - **Block Explorer URL:** (leave empty)
5. **Click "Save"**
6. **Select "Localhost 8545"** from the network dropdown

### Step 3: Fund Your Account

You need test ETH to pay for transactions. Run:

```bash
node fund-account.js YOUR_METAMASK_ADDRESS
```

Replace `YOUR_METAMASK_ADDRESS` with the address you copied in Step 1.

Example:
```bash
node fund-account.js 0x1234567890123456789012345678901234567890
```

This will send 10 ETH to your account (default amount).

**To send a different amount:**
```bash
node fund-account.js YOUR_METAMASK_ADDRESS 5
```

---

## 🌐 Using the DApp

### Step 1: Open the Application

1. Make sure all services are running (check terminal for `✅ All services are running!`)
2. Open your browser
3. Go to: **http://localhost:3000**

### Step 2: Connect MetaMask

1. Click **"Connect MetaMask Wallet"** button
2. MetaMask will pop up asking for permission
3. Click **"Connect"** or **"Next"**
4. Select your account if prompted
5. Click **"Connect"**

### Step 3: Start Using

- ✅ **Add Task:** Type a task and click "Add Task"
- ✅ **Complete Task:** Click the checkbox
- ✅ **Edit Task:** Click the edit icon (✏️)
- ✅ **Delete Task:** Click the delete icon (🗑️)

---

## 🛑 Stopping the Project

When you're done, stop all services:

```bash
./stop.sh
```

**Windows users:**
```bash
bash stop.sh
```

This will stop:
- Blockchain node
- Backend server
- Frontend server

---

## ❌ Troubleshooting

### Problem: "Node.js is not installed"

**Solution:**
- Install Node.js from https://nodejs.org/
- Make sure to install version 18 or higher
- Restart your terminal after installation

### Problem: "npm: command not found"

**Solution:**
- npm comes with Node.js
- Reinstall Node.js from https://nodejs.org/
- Make sure to check "Add to PATH" during installation

### Problem: "Port already in use"

**Solution:**
```bash
# Stop all services first
./stop.sh

# Wait a few seconds, then start again
./start.sh
```

### Problem: "MetaMask can't connect"

**Solutions:**
1. Make sure you're on "Localhost 8545" network in MetaMask
2. Use RPC URL: `http://127.0.0.1:8545` (not localhost)
3. Make sure MetaMask is unlocked
4. Refresh the browser page

### Problem: "Insufficient funds"

**Solution:**
```bash
node fund-account.js YOUR_METAMASK_ADDRESS
```

### Problem: "Contract not found"

**Solution:**
1. Make sure you ran `./start.sh` completely
2. Check that `backend/contract-address.json` exists
3. Restart: `./stop.sh` then `./start.sh`

### Problem: Scripts won't run (Mac/Linux)

**Solution:**
```bash
chmod +x start.sh stop.sh
```

### Problem: Scripts won't run (Windows)

**Solution:**
Use Git Bash or WSL:
```bash
bash start.sh
bash stop.sh
```

Or install Git for Windows: https://git-scm.com/download/win

---

## 📝 Quick Reference

### Start Project
```bash
./start.sh
```

### Stop Project
```bash
./stop.sh
```

### Fund Account
```bash
node fund-account.js YOUR_ADDRESS [AMOUNT]
```

### Check Services
```bash
# Check if services are running
lsof -ti:8545,3001,3000
```

### Access Points
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **Blockchain RPC:** http://localhost:8545

---

## ✅ Verification Checklist

Before using the DApp, make sure:

- [ ] Node.js is installed (v18+)
- [ ] MetaMask extension is installed
- [ ] All services are running (`./start.sh` completed successfully)
- [ ] MetaMask network "Localhost 8545" is added
- [ ] You're on "Localhost 8545" network in MetaMask
- [ ] Your account is funded (check MetaMask balance)
- [ ] Browser is open to http://localhost:3000
- [ ] Wallet is connected in the DApp

---

## 🆘 Still Having Issues?

1. **Check the terminal output** - Look for error messages
2. **Check browser console** - Press F12 → Console tab
3. **Verify services are running:**
   ```bash
   lsof -ti:8545,3001,3000
   ```
4. **Restart everything:**
   ```bash
   ./stop.sh
   ./start.sh
   ```

---

**That's it! You're ready to use the Blockchain Todo DApp! 🎉**

