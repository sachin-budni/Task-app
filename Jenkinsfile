// pipeline {
//     agent {
//         docker {
//             image 'node:6-alpine'
//             args '-p 3000:3000'
//         }
//     }
//     environment {
//             CI = 'true'
//     }
//     stages {
//         stage('Build') {
//             steps {
//                 sh 'npm install'
//             }
//         }
//         stage('Test') {
//                     steps {
//                         sh './jenkins/scripts/test.sh'
//                     }
//         }
//                 stage('Deliver') {
//             steps {
//                 sh './jenkins/scripts/deliver.sh'
//                 input message: 'Finished using the web site? (Click "Proceed" to continue)'
//                 sh './jenkins/scripts/kill.sh'
//             }
//                 }
//     }
// }

pipeline {
    agent any
    
    tools {
        nodejs "node" // Name of your Node.js installation in Jenkins
    }
    
    environment {
        APP_PORT = '3000'
        NODE_ENV = 'production'
    }
    
    stages {
        stage('Checkout') {
            steps {
                git branch: 'master', url: 'https://github.com/sachin-budni/Task-app.git'
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }
        
        // stage('Run Tests') {
        //     steps {
        //         sh 'npm test'
        //     }
        // }
        
        // stage('Build') {
        //     when {
        //         expression { 
        //             return fileExists('package.json') && 
        //             jsonSlurper('package.json').scripts?.build != null 
        //         }
        //     }
        //     steps {
        //         sh 'npm run build'
        //     }
        // }
        
        stage('Deploy') {
            steps {
                // Stop any existing running application
                sh 'pkill -f "node" || true'
                
                // Start the application (using PM2 is recommended for production)
                sh 'npm run start'
                
                // Alternative with PM2:
                // sh 'pm2 restart ecosystem.config.js --update-env || pm2 start ecosystem.config.js'
            }
        }
    }
    
    post {
        always {
            cleanWs()
        }
    }
}