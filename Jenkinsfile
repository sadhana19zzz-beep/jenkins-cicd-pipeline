pipeline {
    agent any

    environment {
        APP_IMAGE = 'jenkins-cicd-demo:latest'
        CONTAINER_NAME = 'jenkins-cicd-demo-container'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub'
                checkout scm
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated application tests inside Docker'
                bat 'docker build --target test -t jenkins-cicd-demo-test .'
            }
        }

        stage('Build') {
            steps {
                echo 'Building production Docker image'
                bat 'docker build -t jenkins-cicd-demo:latest .'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application container'
                bat '''
                    docker rm -f jenkins-cicd-demo-container 2>NUL
                    docker run -d --name jenkins-cicd-demo-container -p 3001:3001 jenkins-cicd-demo:latest
                '''
            }
        }

        stage('Verify') {
            steps {
                echo 'Checking application health'
                bat '''
                    powershell -NoProfile -Command "$ErrorActionPreference='Stop'; for ($i=0; $i -lt 10; $i++) { try { $r=Invoke-RestMethod http://localhost:3001/health; if ($r.status -eq 'healthy') { Write-Host 'Application health check passed'; exit 0 } } catch {}; Start-Sleep -Seconds 2 }; throw 'Health check failed'"
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Jenkins CI/CD pipeline completed!'
        }
        failure {
            echo 'FAILURE: Jenkins CI/CD pipeline failed!'
        }
        always {
            echo 'Pipeline execution finished.'
        }
    }
}
