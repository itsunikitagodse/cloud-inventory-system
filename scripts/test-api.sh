#!/usr/bin/env bash
set -euo pipefail

API_BASE="${1:?Usage: test-api.sh <API_BASE_URL>}"
SHOP_ID="${2:-shop001}"
TOKEN="${TOKEN:-}"

if [[ -z "$TOKEN" ]]; then
  echo "Note: set TOKEN env var to a valid Cognito ID token to call secured endpoints."
  echo "Skipping tests because no TOKEN provided."
  exit 0
fi

echo "Creating sample product..."
curl -sS -X POST "$API_BASE/inventory" \
  -H "Authorization: $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"shopId\":\"$SHOP_ID\",\"productId\":\"P100\",\"productName\":\"Milk\",\"quantity\":8,\"threshold\":3,\"price\":2.5}" | jq .

echo "Listing products..."
curl -sS "$API_BASE/inventory/$SHOP_ID" -H "Authorization: $TOKEN" | jq .

echo "Updating quantity..."
curl -sS -X PUT "$API_BASE/inventory/$SHOP_ID/P100" \
  -H "Authorization: $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"quantity":2}' | jq .

echo "Deleting product..."
curl -sS -X DELETE "$API_BASE/inventory/$SHOP_ID/P100" -H "Authorization: $TOKEN" | jq .
