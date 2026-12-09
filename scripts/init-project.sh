#!/bin/sh
set -eu

name="$1"
module=$(printf '%s' "$name" | tr '-' '_')

sed -i '' "s/my-project/$name/g; s/my_project/$module/g" pyproject.toml
sed -i '' "s/my_project/$module/g" tests/test_smoke.py notebooks/00_welcome.py
mv src/my_project "src/$module"
uv sync
echo "Project renamed to $name (module $module)."
