#!/usr/bin/env bash
set -euo pipefail

STACK_NAME="${1:?Usage: teardown-stack.sh <stack-name>}"
REGION="${2:-us-east-1}"

echo "WARNING: This will delete CloudFormation stack: $STACK_NAME in $REGION"
read -p "Type the stack name to confirm: " CONFIRM
if [[ "$CONFIRM" != "$STACK_NAME" ]]; then
  echo "Confirmation mismatch. Aborting."
  exit 1
fi

aws cloudformation delete-stack --stack-name "$STACK_NAME" --region "$REGION"
echo "Delete requested. Waiting for completion..."
aws cloudformation wait stack-delete-complete --stack-name "$STACK_NAME" --region "$REGION"
echo "Stack deleted."

