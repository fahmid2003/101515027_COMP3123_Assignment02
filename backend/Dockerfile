# Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /app/backend

# Copy package.json and package-lock.json to leverage Docker caching
COPY package*.json ./

# Install app dependencies
# We use --production to skip dev dependencies like nodemon
RUN npm install --only=production

# Copy the rest of the application source code
# This includes server.js, models, controllers, etc.
COPY . .

# Create the directory for file uploads
# This must match the UPLOAD_PATH in your .env file
RUN mkdir -p public/uploads

# Expose the port the app runs on (3001, as defined in server.js/env)
EXPOSE 3001

# Run the application
CMD [ "node", "server.js" ]