#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🛑 Stopping all Blockchain Todo DApp services...${NC}\n"

# Function to kill process on port
kill_port() {
    local port=$1
    local name=$2
    local pid=$(lsof -ti:$port 2>/dev/null)
    
    if [ ! -z "$pid" ]; then
        kill $pid 2>/dev/null
        sleep 1
        # Force kill if still running
        if kill -0 $pid 2>/dev/null; then
            kill -9 $pid 2>/dev/null
        fi
        echo -e "${GREEN}✅ Stopped $name (port $port)${NC}"
        return 0
    else
        echo -e "${YELLOW}ℹ️  $name (port $port) was not running${NC}"
        return 1
    fi
}

# Kill services by port
kill_port 8545 "Hardhat node"
kill_port 3001 "Backend server"
kill_port 3000 "Frontend server"

# Also kill any related processes
echo ""
echo -e "${YELLOW}Cleaning up any remaining processes...${NC}"

# Kill hardhat node processes
pkill -f "hardhat node" 2>/dev/null && echo -e "${GREEN}✅ Stopped Hardhat processes${NC}"

# Kill vite processes
pkill -f "vite" 2>/dev/null && echo -e "${GREEN}✅ Stopped Vite processes${NC}"

# Kill node server.js processes
pkill -f "node server.js" 2>/dev/null && echo -e "${GREEN}✅ Stopped Node server processes${NC}"

echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ All services stopped${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
