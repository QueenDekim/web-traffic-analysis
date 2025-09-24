# Use an official Python runtime as a parent image
FROM python:3.12-slim

# Set the working directory in the container
WORKDIR /app

# Install netcat for the wait-for-it script
RUN apt-get update && apt-get install -y netcat-openbsd

# Copy the requirements file into the container at /app
COPY ./requirements.txt /app/

# Install any needed packages specified in requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application code into the container at /app
COPY . /app/

# Make the wait-for-it script executable
RUN chmod +x /app/wait-for-it.sh

# Make port 8000 available to the world outside this container
EXPOSE 8000

# Run the command to start the app
CMD ["bash", "-c", "/app/wait-for-it.sh db 5432 -- alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port 8000"]

