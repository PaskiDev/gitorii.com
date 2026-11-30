#!/bin/sh
# Gitorii installer — https://gitorii.com
# Usage: curl -fsSL https://gitorii.com/install.sh | sh

set -e

GITLAB_PROJECT="paskidev%2Fgitorii"
PACKAGE_REGISTRY="https://gitlab.com/api/v4/projects/${GITLAB_PROJECT}/packages/generic/gitorii"
BINARY_NAME="torii"
INSTALL_DIR="/usr/local/bin"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BOLD='\033[1m'
RESET='\033[0m'

info()    { printf "${BOLD}[gitorii]${RESET} %s\n" "$1"; }
success() { printf "${GREEN}[gitorii]${RESET} %s\n" "$1"; }
warn()    { printf "${YELLOW}[gitorii]${RESET} %s\n" "$1"; }
error()   { printf "${RED}[gitorii]${RESET} %s\n" "$1" >&2; exit 1; }

# Detect OS and architecture
detect_platform() {
    OS=$(uname -s)
    ARCH=$(uname -m)

    case "$OS" in
        Linux)
            case "$ARCH" in
                x86_64)  PLATFORM="x86_64-unknown-linux-gnu" ;;
                aarch64) PLATFORM="aarch64-unknown-linux-gnu" ;;
                arm64)   PLATFORM="aarch64-unknown-linux-gnu" ;;
                *) error "Unsupported architecture: $ARCH. Install via cargo: cargo install gitorii" ;;
            esac
            ;;
        Darwin)
            case "$ARCH" in
                x86_64) PLATFORM="x86_64-apple-darwin" ;;
                arm64)  PLATFORM="aarch64-apple-darwin" ;;
                *) error "Unsupported architecture: $ARCH" ;;
            esac
            ;;
        *)
            error "Unsupported OS: $OS. On Windows, download from https://gitorii.com/releases or run: cargo install gitorii"
            ;;
    esac
}

# Get latest version tag from GitLab API
get_latest_version() {
    if command -v curl >/dev/null 2>&1; then
        VERSION=$(curl -fsSL "https://gitlab.com/api/v4/projects/${GITLAB_PROJECT}/releases" \
            | grep -o '"tag_name":"v[^"]*"' | head -1 | grep -o 'v[^"]*')
    elif command -v wget >/dev/null 2>&1; then
        VERSION=$(wget -qO- "https://gitlab.com/api/v4/projects/${GITLAB_PROJECT}/releases" \
            | grep -o '"tag_name":"v[^"]*"' | head -1 | grep -o 'v[^"]*')
    else
        error "curl or wget required"
    fi

    if [ -z "$VERSION" ]; then
        error "Could not determine latest version. Check https://gitorii.com/releases"
    fi
}

# Download binary from Generic Package Registry
download_binary() {
    URL="${PACKAGE_REGISTRY}/${VERSION}/torii-${PLATFORM}"
    TMP=$(mktemp)

    info "Downloading gitorii ${VERSION} for ${PLATFORM}..."

    if command -v curl >/dev/null 2>&1; then
        curl -fsSL --progress-bar "$URL" -o "$TMP" || error "Download failed: $URL"
    else
        wget -q --show-progress "$URL" -O "$TMP" || error "Download failed: $URL"
    fi

    chmod +x "$TMP"
    echo "$TMP"
}

# Install binary
install_binary() {
    TMP_BIN="$1"

    if [ -w "$INSTALL_DIR" ]; then
        mv "$TMP_BIN" "$INSTALL_DIR/$BINARY_NAME"
    else
        info "Requesting sudo to install to $INSTALL_DIR..."
        sudo mv "$TMP_BIN" "$INSTALL_DIR/$BINARY_NAME"
    fi
}

main() {
    info "Installing Gitorii..."
    detect_platform
    get_latest_version
    TMP_BIN=$(download_binary)
    install_binary "$TMP_BIN"

    # Verify
    if command -v torii >/dev/null 2>&1; then
        INSTALLED_VERSION=$(torii --version 2>/dev/null || echo "unknown")
        success "Gitorii installed successfully! ($INSTALLED_VERSION)"
        printf "\n  Try it:\n"
        printf "    ${BOLD}torii init${RESET}            initialize a repo\n"
        printf "    ${BOLD}torii save -am \"msg\"${RESET}  stage all and commit\n"
        printf "    ${BOLD}torii sync${RESET}            pull and push\n\n"
        printf "  Docs: https://gitorii.com/docs\n\n"
    else
        warn "Binary installed but 'torii' not found in PATH."
        warn "Add $INSTALL_DIR to your PATH or restart your shell."
    fi
}

main
