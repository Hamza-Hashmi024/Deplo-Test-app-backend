# Step 1: Use Node.js official lightweight image
FROM node:22-alpine

# Step 2: Set working directory inside container
WORKDIR /app

# Step 3: Copy package.json & package-lock.json
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install --production

# Step 5: Copy all backend source code
COPY . .

# Step 6: Expose backend port
EXPOSE 5000

# Step 7: Start backend
CMD ["npm", "start"]