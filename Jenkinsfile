pipeline {
    agent {
        docker { 
            image 'cypress/browsers:22.15.0' 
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
                    sh 'yarn cypress run --browser chrome'
                }
            }
        }
        stage('Testes no Frontend (web)') {
            steps {
                dir('web'){
                    sh 'yarn install --immutable'
                    sh 'yarn cypress install'
                    sh 'yarn cypress run --browser chrome'
                }
            }
        }
    }
}