// Alternative to GitHub Actions: same pipeline for Jenkins
pipeline {
  agent any
  tools { nodejs 'node20' }   // configure a NodeJS installation named "node20" in Jenkins

  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Test')     { steps { sh 'npm test' } }
    stage('Build')    { steps { sh 'npm run build' } }
    stage('Deploy') {
      when { branch 'main' }
      steps {
        archiveArtifacts artifacts: 'dist/**', fingerprint: true
        echo 'Deploying dist/ ... (replace with scp/rsync/docker push to your server)'
      }
    }
  }
  post {
    success { echo 'Pipeline succeeded' }
    failure { echo 'Pipeline failed - check the logs' }
  }
}
