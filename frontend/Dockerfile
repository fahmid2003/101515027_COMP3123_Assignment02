# --- Stage 1: Build the React Application ---
FROM node:18-alpine as build-stage

WORKDIR /app/frontend

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app source code
COPY . .

# Set the environment variable for the backend URL during the build process
# We use the service name 'backend' and its internal port '3001'
# NOTE: You must update your React code (e.g., axiosConfig.js) to use 
# a relative path or an environment variable that resolves to the 
# container name 'backend' for API calls if you want to deploy outside of Docker Compose.
# For simplicity here, we rely on the internal Docker network name 'backend' in axiosConfig.js

# Build the React app
RUN npm run build


# --- Stage 2: Serve the Application with Nginx ---
FROM nginx:alpine

# Copy the build output from the previous stage to Nginx's public directory
COPY --from=build-stage /app/frontend/build /usr/share/nginx/html

# Copy a custom Nginx configuration file (optional but recommended for SPAs like React)
# This ensures all unknown routes fall back to index.html (important for react-router-dom)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose the port Nginx is running on
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]