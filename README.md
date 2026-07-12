# DevOps Task 5 - Docker Containerization

## Objective
Containerize a simple Node.js application using Docker and deploy the image to Docker Hub.

## Technologies Used
- Node.js
- Express.js
- Docker
- Docker Hub

## Project Structure
```
Dev_T5/
├── app.js
├── Dockerfile
├── .dockerignore
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Steps Performed
1. Created a simple Node.js application.
2. Wrote a Dockerfile using the Node 20 Alpine image.
3. Optimized Docker build layers.
4. Used a non-root user inside the container.
5. Configured the application using environment variables.
6. Built and tested the Docker image locally.
7. Pushed the image to Docker Hub.

## Run Locally

Build the image:

```bash
docker build -t dev_t5 .
```

Run the container:

```bash
docker run -d -e PORT=3000 -p 3001:3000 --name dev_t5_container dev_t5
```

Open:

```
http://localhost:3001
```

## Docker Hub Image

```
bhoomigor/dev_t5:latest
```

## Outcome

Successfully containerized the application and pushed the Docker image to Docker Hub.