#!/usr/bin/env bash
set -euo pipefail

PARAM_FILE="${1:-cloudformation/parameters/dev-params.json}"

if [[ ! -f "$PARAM_FILE" ]]; then
  echo "Parameter file not found: $PARAM_FILE" >&2
  exit 1
fi

STACK_NAME=$(jq -r '.StackName' "$PARAM_FILE")
REGION=$(jq -r '.Region' "$PARAM_FILE")

PARAMS=$(jq -r '.Parameters | to_entries | map("\(.key)=\(.value)") | join(" ")' "$PARAM_FILE")
CAPS=$(jq -r '.Capabilities | join(" ")' "$PARAM_FILE")

echo "Deploying stack: $STACK_NAME in region: $REGION"
set -x
aws cloudformation deploy \
  --template-file cloudformation/inventory-fullstack.yml \
  --stack-name "$STACK_NAME" \
  --parameter-overrides $PARAMS \
  --capabilities $CAPS \
  --region "$REGION"
set +x

echo "Stack deployed. Outputs:"
aws cloudformation describe-stacks --stack-name "$STACK_NAME" --region "$REGION" \
  --query "Stacks[0].Outputs" --output table
