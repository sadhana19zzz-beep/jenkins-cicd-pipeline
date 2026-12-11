# Jenkins CI/CD Pipeline with Docker

A hands-on CI/CD project demonstrating how Jenkins automates application testing, Docker image creation, deployment, and health verification whenever code is pushed to GitHub.

## Project Overview

This project implements an automated CI/CD pipeline for a Node.js and Express application using **Jenkins, Docker, and GitHub**.

Whenever a developer pushes changes to the GitHub repository, a GitHub webhook notifies Jenkins and automatically triggers the pipeline.

The pipeline checks out the source code, runs automated tests, builds a Docker image, deploys the application as a container, and verifies that the application is healthy.

## Architecture

```text
Developer
    |
    | Git Push
    v
GitHub Repository
    |
    | Webhook Notification
    v
Jenkins
    |
    v
Checkout
    |
    v
Test
    |
    v
Docker Build
    |
    v
Deploy Container
    |
    v
Health Verification
    |
    v
Application Running
```

## Technologies Used

- **Jenkins** – CI/CD automation and pipeline orchestration
- **Docker** – Containerization and application deployment
- **Node.js** – JavaScript runtime
- **Express.js** – Backend web framework
- **Jest** – Automated testing
- **Supertest** – HTTP endpoint testing
- **Git & GitHub** – Version control and source code management
- **GitHub Webhooks** – Automatic pipeline triggering
- **Groovy** – Jenkins Pipeline scripting

## Pipeline Stages

The Jenkins pipeline is defined in the `Jenkinsfile` using Declarative Pipeline syntax.

| Stage | Description |
|---|---|
| Checkout | Retrieves source code from GitHub |
| Test | Runs automated tests inside Docker |
| Build | Builds the production Docker image |
| Deploy | Runs the application in a Docker container |
| Verify | Checks application health through its health endpoint |

## Project Structure

```text
jenkins-cicd-pipeline/
│
├── tests/
│   └── app.test.js
│
├── .dockerignore
├── .gitignore
├── app.js
├── Dockerfile
├── Jenkinsfile
├── package.json
├── package-lock.json
└── README.md
```

## Application Endpoints

| Endpoint | Purpose |
|---|---|
| `/` | Returns application information |
| `/health` | Checks application health |

Example health-check response:

```json
{
  "status": "healthy",
  "application": "Jenkins CI/CD Demo"
}
```

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/sadhana19zzz-beep/jenkins-cicd-pipeline.git
cd jenkins-cicd-pipeline
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run automated tests

```bash
npm test
```

### 4. Start the application

```bash
npm start
```

Open `http://localhost:3001` in your browser.

## Run with Docker

Build the Docker image:

```bash
docker build -t jenkins-cicd-demo:latest .
```

Run the container:

```bash
docker run -d --name jenkins-cicd-demo-container -p 3001:3001 jenkins-cicd-demo:latest
```

Check the application:

```text
http://localhost:3001/health
```

## Jenkins Configuration

1. Install and configure Jenkins.
2. Create a Pipeline job.
3. Select **Pipeline script from SCM**.
4. Choose Git as the source control system.
5. Add the repository URL.
6. Set the branch to `*/main`.
7. Set the Script Path to `Jenkinsfile`.
8. Enable **GitHub hook trigger for GITScm polling**.
9. Configure the GitHub webhook to notify Jenkins when code is pushed.

For a locally hosted Jenkins instance, a secure public tunnel can be used to receive GitHub webhook events during testing.

## Automatic Trigger Verification

The pipeline was tested by pushing a new commit to the GitHub `main` branch.

The GitHub webhook successfully delivered the push event, and Jenkins automatically started **Build #4** without manually selecting Build Now.

This verifies the GitHub-to-Jenkins webhook integration and automatic pipeline triggering.

## Learning Outcomes

Through this project, I gained practical experience with:

- Creating Declarative Jenkins Pipelines.
- Automating application testing.
- Building and running Docker containers.
- Integrating GitHub with Jenkins using webhooks.
- Automating CI/CD workflows.
- Verifying application deployment using health checks.

## Repository

**GitHub:** https://github.com/sadhana19zzz-beep/jenkins-cicd-pipeline

---

*Built as a hands-on DevOps project to explore Jenkins automation, Docker containerization, and continuous integration and delivery.*
