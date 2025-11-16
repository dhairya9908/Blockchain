# 🔧 Troubleshooting Guide

## Issue: MetaMask Not Connecting to RPC

### Problem: "Unable to connect to Localhost 8545"

**Solution: Use 127.0.0.1 instead of localhost**

In MetaMask, when adding the network, use:
- **RPC URL:** `http://127.0.0.1:8545` (NOT `http://localhost:8545`)

Some systems have issues resolving "localhost" but work fine with the IP address.

**Steps to fix:**
1. Open MetaMask → Network dropdown → Settings (⚙️)
2. Edit RPC URL to: `http://127.0.0.1:8545`
3. Save and try again

---

## Issue: MetaMask Not Connecting to RPC (General)

### Step 1: Verify Services Are Running

```bash
# Check if services are running
lsof -ti:8545,3001,3000
```

All three ports should show process IDs.

### Step 2: Test RPC Directly

```bash
curl -X POST http://localhost:8545 \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'
```

Should return: `{"jsonrpc":"2.0","id":1,"result":"0x..."}`

### Step 3: Configure MetaMask Network

1. **Open MetaMask**
2. **Click Network dropdown** (top of MetaMask)
3. **Click "Add Network"** or "Add a network manually"
4. **Enter these details:**
   - **Network Name:** `Localhost 8545`
   - **RPC URL:** `http://localhost:8545` or `http://127.0.0.1:8545`
   - **Chain ID:** `1337`
   - **Currency Symbol:** `ETH`
   - **Block Explorer URL:** (leave empty)

5. **Click "Save"**
6. **Select "Localhost 8545"** from the network dropdown

### Step 4: Verify Connection

1. Open browser console (F12)
2. Go to http://localhost:3000
3. Click "Connect MetaMask Wallet"
4. Check console for errors

### Common Issues:

**"Provider not found"**
- MetaMask extension not installed
- MetaMask not unlocked

**"Network mismatch"**
- Make sure you're on "Localhost 8545" network in MetaMask
- Chain ID must be exactly `1337`

**"RPC Error"**
- Hardhat node not running: `./start.sh`
- Wrong RPC URL in MetaMask (should be `http://localhost:8545`)

**"Connection refused"**
- Services not started: Run `./start.sh`
- Port 8545 blocked by firewall

### Quick Fix:

1. Stop everything: `./stop.sh`
2. Start again: `./start.sh`
3. Wait 10 seconds
4. Configure MetaMask network (see Step 3)
5. Refresh browser page
6. Connect wallet

