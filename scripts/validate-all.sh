#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TEMPLATES_DIR="$REPO_ROOT/templates"
ERRORS=0

echo "=== Validating all agent templates ==="
echo ""

# Check every template has agent.yaml
for template_dir in "$TEMPLATES_DIR"/*/; do
  template=$(basename "$template_dir")
  echo "--- $template ---"

  # Check agent.yaml exists
  if [ ! -f "$template_dir/agent.yaml" ]; then
    echo "  ERROR: Missing agent.yaml"
    ERRORS=$((ERRORS + 1))
    continue
  fi
  echo "  agent.yaml: OK"

  # Check required fields in agent.yaml
  for field in aps_version agent runtime; do
    if ! grep -q "$field" "$template_dir/agent.yaml"; then
      echo "  ERROR: Missing required field '$field' in agent.yaml"
      ERRORS=$((ERRORS + 1))
    fi
  done

  # Check README exists
  if [ -f "$template_dir/README.md" ]; then
    echo "  README.md: OK"
  else
    echo "  WARNING: Missing README.md"
  fi

  # Check for test files
  if ls "$template_dir"/tests/* &>/dev/null; then
    echo "  tests: OK"
  else
    echo "  WARNING: No test files found"
  fi

  echo ""
done

# Check for forbidden terms
echo "--- Checking for forbidden terms ---"
FORBIDDEN="\bcrypto\b|\bblockchain\b|\bweb3\b|\bDeFi\b|\bmarketplace\b|\bsettlement\b|\bpillars\b|solo founder"
if grep -riEP "$FORBIDDEN" "$TEMPLATES_DIR" "$REPO_ROOT/README.md" 2>/dev/null; then
  echo "  ERROR: Forbidden terms found!"
  ERRORS=$((ERRORS + 1))
else
  echo "  No forbidden terms found: OK"
fi

echo ""
if [ $ERRORS -gt 0 ]; then
  echo "=== FAILED: $ERRORS error(s) found ==="
  exit 1
else
  echo "=== ALL TEMPLATES VALID ==="
fi
