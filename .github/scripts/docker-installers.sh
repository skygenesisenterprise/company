#!/usr/bin/env bash
set -euo pipefail
[[ $RELEASE_TAG =~ ^v[0-9]+\.[0-9]+\.[0-9]+(-(alpha|beta|rc)\.[0-9]+)?$ ]]
for file in install.sh install.ps1; do
  [[ $(grep -c '^# __company_RELEASE_PIN__$' "$file") == 1 ]]
done
sed -i "s|^# __company_RELEASE_PIN__\$|company_VERSION=\"\${company_VERSION:-$RELEASE_TAG}\"|" install.sh
sed -i "s|^# __company_RELEASE_PIN__\$|if (-not \$env:company_VERSION) { \$env:company_VERSION = '$RELEASE_TAG' }|" install.ps1
bash -n install.sh
cp install.sh install-company.sh
chmod +x install.sh install-company.sh install.ps1
