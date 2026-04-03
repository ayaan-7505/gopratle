#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo "================================"
echo -e "${GREEN}Event Requirement Posting Setup${NC}"
echo "================================"

# Check prerequisites
echo -e "\n${YELLOW}Checking prerequisites...${NC}"

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js found: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found. Please install from https://nodejs.org/${NC}"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm found: $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm not found${NC}"
    exit 1
fi

# Setup Frontend
echo -e "\n================================"
echo -e "${YELLOW}Setting up Frontend...${NC}"
echo "================================"

cd frontend || exit 1

echo -e "${YELLOW}Installing frontend dependencies...${NC}"
npm install

if [ ! -f .env.local ]; then
    echo -e "${YELLOW}Creating .env.local...${NC}"
    echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local
    echo -e "${GREEN}✓ Created .env.local${NC}"
else
    echo -e "${GREEN}✓ .env.local already exists${NC}"
fi

cd .. || exit 1

# Setup Backend
echo -e "\n================================"
echo -e "${YELLOW}Setting up Backend...${NC}"
echo "================================"

cd backend || exit 1

echo -e "${YELLOW}Installing backend dependencies...${NC}"
npm install

if [ ! -f .env ]; then
    echo -e "${YELLOW}Creating .env...${NC}"
    cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/event_requirements
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
EOF
    echo -e "${GREEN}✓ Created .env${NC}"
else
    echo -e "${GREEN}✓ .env already exists${NC}"
fi

cd .. || exit 1

# Summary
echo -e "\n================================"
echo -e "${GREEN}Setup Complete!${NC}"
echo "================================"

echo -e "\n${YELLOW}Next steps:${NC}"
echo "1. Ensure MongoDB is running (local or Atlas)"
echo "2. Start backend in Terminal 1:"
echo "   cd backend && npm run dev"
echo "3. Start frontend in Terminal 2:"
echo "   cd frontend && npm run dev"
echo "4. Open http://localhost:3000 in browser"
echo ""
echo -e "${GREEN}For more details, see QUICKSTART.md${NC}"
