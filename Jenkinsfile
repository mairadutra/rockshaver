pipeline {
    agent {
        docker { 
            image 'cypress/browsers:latest' 
            args '-u root --network rockshaver_skynet'
            }
    }
    stages {
        stage('Testes no Backend') {
            steps {
                dir('api'){
                    sh 'npm install -g corepack'
                    sh 'corepack enable'
                    sh 'yarn install --immutable'
                    sh 'yarn cypress install'
                    sh 'yarn cypress run'
                }
            }
        }
        stage('Testes no Frontend (Mobile)') {
            steps {
                dir('mobile'){
                    sh 'yarn install --immutable'
                    sh 'yarn cypress install'
                    sh 'yarn cypress run'
                }
            }
        }
        stage('Testes no Frontend (web)') {
            steps {
                dir('web'){
                    sh 'yarn install --immutable'
                    sh 'yarn cypress install'
                    sh 'yarn cypress run'
                }
            }
        }
    }
}