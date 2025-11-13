#!/usr/bin/env bash
set -euo pipefail

REPO_URL="${1:?Usage: amplify-connect.sh <GitHubRepoURL>}"
BRANCH="${2:-main}"
APP_NAME="${3:-cloudinv-frontend-dev}"

echo "Connecting Amplify to $REPO_URL ($BRANCH)"
aws amplify create-app --name "$APP_NAME" --repository "$REPO_URL" >/dev/null
APP_ID=$(aws amplify list-apps --query "apps[?name=='$APP_NAME'].appId" --output text)
aws amplify create-branch --app-id "$APP_ID" --branch-name "$BRANCH" >/dev/null
echo "Amplify AppId: $APP_ID"
