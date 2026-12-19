
#!/usr/bin/env bash

set -euo pipefail

# RecOS build configuration
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
KERNEL_DIR="$ROOT_DIR/kernel"
ISO_ROOT="$KERNEL_DIR/iso_root"
LIMINE_DIR="$ISO_ROOT/boot/limine"
BUILD_DIR="$ROOT_DIR/build"
ISO_FILE="$BUILD_DIR/recos.iso"

echo "================================"
echo "       RecOS OS Builder"
echo "================================"

# Check required tools
for tool in make xorriso limine x86_64-elf-gcc x86_64-elf-ld; do
    if ! command -v "$tool" >/dev/null 2>&1; then
        echo "ERROR: Required tool not found: $tool"
        exit 1
    fi
done

# Check Limine boot files
for file in \
    "$LIMINE_DIR/limine.conf" \
    "$LIMINE_DIR/limine-bios.sys" \
    "$LIMINE_DIR/limine-bios-cd.bin" \
    "$LIMINE_DIR/limine-uefi-cd.bin"
do
    if [ ! -f "$file" ]; then
        echo "ERROR: Missing required file: $file"
        exit 1
    fi
done

# Build the kernel
echo "[1/3] Compiling RecOS kernel..."
make -C "$KERNEL_DIR"

# Check kernel output
if [ ! -f "$KERNEL_DIR/kernel.elf" ]; then
    echo "ERROR: kernel.elf was not generated."
    exit 1
fi

# Prepare ISO directory
echo "[2/3] Preparing boot files..."
mkdir -p "$ISO_ROOT/boot"
mkdir -p "$BUILD_DIR"

cp "$KERNEL_DIR/kernel.elf" "$ISO_ROOT/boot/kernel.elf"

# Generate bootable ISO
echo "[3/3] Creating RecOS ISO..."

xorriso -as mkisofs \
    -R -r -J \
    -b boot/limine/limine-bios-cd.bin \
    -no-emul-boot \
    -boot-load-size 4 \
    -boot-info-table \
    --efi-boot boot/limine/limine-uefi-cd.bin \
    -efi-boot-part \
    --efi-boot-image \
    --protective-msdos-label \
    "$ISO_ROOT" \
    -o "$ISO_FILE"

limine bios-install "$ISO_FILE"

echo "================================"
echo "RecOS ISO created successfully!"
echo "Output: $ISO_FILE"
echo "================================"
