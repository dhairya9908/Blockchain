#!/bin/bash

# Load nvm if available
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Use Node.js 18 or higher
if command -v nvm &> /dev/null; then
    nvm use 18 2>/dev/null || nvm use 20 2>/dev/null || nvm use node 2>/dev/null
fi

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Starting Blockchain Todo DApp...${NC}\n"

# Function to fund account
fund_account() {
    local address=$1
    local amount=${2:-10}
    
    if [ -z "$address" ]; then
        return
    fi
    
    echo -e "${BLUE}💰 Funding MetaMask account...${NC}"
    node fund-account.js "$address" "$amount" 2>/dev/null
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Account funded with ${amount} ETH${NC}\n"
    else
        echo -e "${YELLOW}⚠️  Could not fund account (this is okay if Hardhat node isn't ready yet)${NC}\n"
    fi
}

# Function to cleanup on exit
cleanup() {
    echo -e "\n${YELLOW}🛑 Shutting down services...${NC}"
    kill $HARDHAT_PID 2>/dev/null
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    kill $TAIL_PID 2>/dev/null
    echo -e "${GREEN}✅ All services stopped${NC}"
    exit 0
}

# Trap Ctrl+C and cleanup
trap cleanup SIGINT SIGTERM

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js first.${NC}"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed. Please install npm first.${NC}"
    exit 1
fi

# Check for funding option
FUND_ADDRESS=""
FUND_AMOUNT="10"
if [ "$1" == "--fund" ] || [ "$1" == "-f" ]; then
    if [ -n "$2" ]; then
        FUND_ADDRESS="$2"
        FUND_AMOUNT="${3:-10}"
    else
        echo -e "${YELLOW}💡 Usage: ./start.sh [--fund <ADDRESS> [AMOUNT]]${NC}"
        echo -e "${YELLOW}   Example: ./start.sh --fund 0x1234... 10${NC}\n"
    fi
fi

# Step 1: Install dependencies
echo -e "${BLUE}📦 Step 1: Installing dependencies...${NC}"

if [ ! -d "contracts/node_modules" ]; then
    echo -e "${YELLOW}   Installing contract dependencies...${NC}"
    cd contracts && npm install > /dev/null 2>&1 && cd ..
fi

if [ ! -d "backend/node_modules" ]; then
    echo -e "${YELLOW}   Installing backend dependencies...${NC}"
    cd backend && npm install > /dev/null 2>&1 && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo -e "${YELLOW}   Installing frontend dependencies...${NC}"
    cd frontend && npm install > /dev/null 2>&1 && cd ..
fi

echo -e "${GREEN}✅ Dependencies installed${NC}\n"

# Step 2: Compile contracts
echo -e "${BLUE}🔨 Step 2: Compiling smart contracts...${NC}"
cd contracts
npm run compile > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Contract compilation failed${NC}"
    exit 1
fi
cd ..
echo -e "${GREEN}✅ Contracts compiled${NC}\n"

# Step 3: Start Hardhat node
echo -e "${BLUE}⛓️  Step 3: Starting local blockchain (Hardhat node)...${NC}"
cd contracts
npx hardhat node > /dev/null 2>&1 &
HARDHAT_PID=$!
cd ..

# Wait for Hardhat node to start
echo -e "${YELLOW}   Waiting for blockchain to start...${NC}"
sleep 5

# Check if Hardhat node is running
if ! kill -0 $HARDHAT_PID 2>/dev/null; then
    echo -e "${RED}❌ Failed to start Hardhat node${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Blockchain running on http://localhost:8545 (PID: $HARDHAT_PID)${NC}\n"

# Step 4: Deploy contract
echo -e "${BLUE}📝 Step 4: Deploying smart contract...${NC}"
cd contracts
npm run deploy:local > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Contract deployment failed${NC}"
    kill $HARDHAT_PID 2>/dev/null
    exit 1
fi
cd ..
echo -e "${GREEN}✅ Contract deployed${NC}\n"

# Step 5: Fund account if requested
if [ -n "$FUND_ADDRESS" ]; then
    sleep 2
    fund_account "$FUND_ADDRESS" "$FUND_AMOUNT"
fi

# Step 6: Start backend server
echo -e "${BLUE}🔧 Step 5: Starting backend server...${NC}"
cd backend
node server.js > /dev/null 2>&1 &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 2

# Check if backend is running
if ! kill -0 $BACKEND_PID 2>/dev/null; then
    echo -e "${RED}❌ Failed to start backend server${NC}"
    kill $HARDHAT_PID 2>/dev/null
    exit 1
fi

echo -e "${GREEN}✅ Backend running on http://localhost:3001 (PID: $BACKEND_PID)${NC}\n"

# Step 7: Start frontend server
echo -e "${BLUE}🎨 Step 6: Starting frontend server...${NC}"
cd frontend
npm run dev > /dev/null 2>&1 &
FRONTEND_PID=$!
cd ..

# Wait for frontend to start
sleep 3

# Check if frontend is running
if ! kill -0 $FRONTEND_PID 2>/dev/null; then
    echo -e "${RED}❌ Failed to start frontend server${NC}"
    kill $HARDHAT_PID 2>/dev/null
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo -e "${GREEN}✅ Frontend running on http://localhost:3000 (PID: $FRONTEND_PID)${NC}\n"

# Success message
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ All services are running!${NC}\n"
echo -e "${BLUE}📍 Services:${NC}"
echo -e "   • Blockchain:  http://localhost:8545"
echo -e "   • Backend API: http://localhost:3001"
echo -e "   • Frontend:    http://localhost:3000\n"
echo -e "${YELLOW}📋 Next steps:${NC}"
echo -e "   1. Open http://localhost:3000 in your browser"
echo -e "   2. Connect your MetaMask wallet"
echo -e "   3. Make sure you're on 'Localhost 8545' network in MetaMask"
if [ -z "$FUND_ADDRESS" ]; then
    echo -e "   4. To fund your account, run: ${GREEN}node fund-account.js YOUR_ADDRESS${NC}"
fi
echo -e "\n${YELLOW}🛑 To stop all services, run: ${GREEN}./stop.sh${NC} or press Ctrl+C${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"

# Keep script running
echo -e "${BLUE}📊 Services are running in the background...${NC}"
echo -e "${YELLOW}Press Ctrl+C to stop all services${NC}\n"

# Wait for user interrupt
wait
