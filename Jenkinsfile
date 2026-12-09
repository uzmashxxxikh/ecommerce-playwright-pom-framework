pipeline {
  agent any

  options {
    timeout(time: 30, unit: 'MINUTES')
    timestamps()
  }

  environment {
    CI = 'true'
    PLAYWRIGHT_BROWSERS_PATH = "${WORKSPACE}/.cache/ms-playwright"
  }

  stages {
    stage('Install dependencies') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm ci'
          } else {
            bat 'npm ci'
          }
        }
      }
    }

    stage('Install Chromium') {
      steps {
        script {
          if (isUnix()) {
            sh 'npx playwright install --with-deps chromium'
          } else {
            bat 'npx playwright install chromium'
          }
        }
      }
    }

    stage('Run Playwright tests') {
      steps {
        script {
          if (isUnix()) {
            sh 'npx playwright test --project=chrome --reporter=line'
          } else {
            bat 'npx playwright test --project=chrome --reporter=line'
          }
        }
      }
      post {
        always {
          script {
            if (isUnix()) {
              sh 'test -f playwright-report/index.html || true'
            } else {
              bat 'if exist playwright-report\\index.html (exit /b 0) else (exit /b 0)'
            }
          }
          archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
          archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
        }
      }
    }
  }
}
