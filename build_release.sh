#!/usr/bin/env bash
# Build the frontend and a versioned PS5 Nexus Manager ELF.
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

VERSION=$(awk '/^#define MENU_VERSION / {gsub(/"/, "", $3); print $3}' include/pldmgr.h | tr -d '\r')
if [[ ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo "Error: include/pldmgr.h must define a numeric MENU_VERSION (x.y.z)." >&2
    exit 1
fi

OUTPUT_ELF="ps5-nexus-manager-v${VERSION}.elf"
IMAGE_NAME="ps5-payload-sdk-pldmgr"

echo "--- Building PS5 Nexus Manager v$VERSION ---"
echo "[1/3] Building React frontend..."
make frontend-build

# Always evaluate the Dockerfile. Docker reuses unchanged layers, but changes
# to Dockerfile.sdk or build_deps.sh must invalidate an older local SDK image.
echo "[2/3] Building/verifying SDK image..."
docker build -t "$IMAGE_NAME" -f Dockerfile.sdk .

echo "[3/3] Building native ELF..."
docker run --rm -v "$(pwd):/src" -w /src "$IMAGE_NAME"     sh -ec 'make clean && make all'

if [[ ! -s pldmgr.elf ]]; then
    echo "Error: native build did not produce a non-empty pldmgr.elf." >&2
    exit 1
fi
mv -- pldmgr.elf "$OUTPUT_ELF"
echo "--- Build complete: $OUTPUT_ELF ---"
