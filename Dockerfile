# Start from official Node.js image (small Alpine Linux version)
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first (for faster builds)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy all app files
COPY . .

# Open port 3000
EXPOSE 3000

# Set environment to production
ENV NODE_ENV=production

# Command to start the app
CMD ["node", "app.js"]
