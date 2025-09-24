# Use an official nginx image as a parent image
FROM nginx:stable-alpine

# Copy the static files from the frontend directory to the nginx html directory
COPY . /usr/share/nginx/html

# Copy the nginx configuration file
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port 80
EXPOSE 80

# Start nginx when the container launches
CMD ["nginx", "-g", "daemon off;"]

