#!/usr/bin/env bash
# dev.sh -- set up the database and start the app
# Usage: ./setup.sh [--seed] [--reset]
set -euo pipefail

DB_NAME="plant_quotes"
SEED=false
RESET=false

for argument in "$@"; do
    case "$argument" in
        --seed)  SEED=true ;;
        --reset) RESET=true ;;
        *) echo "Unknown option: $argument"; echo "Usage: ./setup.sh [--seed] [--reset]"; echo "    [--seed] | Inputs test seed data"; echo "   [--reset] | Resets data"; exit 1 ;;
    esac
done

start() {
    echo
    echo "Hello! This script will:"
    echo "- Check if 'mySQL', 'node', and 'npm' are installed."
    echo "- Copy a .env file, and create a database and user to access project database."
    echo "- Run plant_quotes project app, and open in default browser."
    echo "Please make sure the required dependencies are installed."
    echo ''
    read -r -p "Is this okay? [y/N] " answer
    [[ "$answer" =~ ^[Yy]$ ]] || { echo "Exiting program."; exit 0; }
    echo ''
}

# check if 'mysql', 'node', 'npm' are installed 
check_requirements() {
    for tool in mysql node npm; do
        command -v "$tool" >/dev/null 2>&1 || {
            echo "Error: '$tool' is not installed or not on your PATH."
            exit 1
        }
    done
}

setup_env() {
    if [ ! -f .env ]; then
        cp .env.example .env
        echo "Created .env from .env.example"
    fi

    set -a      # load DB_* variables into this shell
    source .env # shellcheck disable=SC1091
    set +a

    export MYSQL_PWD="${DB_PASSWORD:-}"
}

app_mysql() {
    mysql -u "${DB_USER:-app}" -h "${DB_HOST:-localhost}" "$@"
}

schema_exists() {
    app_mysql "$DB_NAME" -e "DESCRIBE Quotes" >/dev/null 2>&1
}

run_root_sql() {
    local file="$1"
    if [ "$(uname)" = "Linux" ]; then
        sudo mysql < "$file"
    else
        echo "Enter your local MySQL root password (press Enter if none):"
        echo ''
        mysql -u root -p < "$file"
    fi
}

setup_database() {
    if $RESET; then
        read -r -p "This will DELETE all data in '$DB_NAME'. Continue? [y/N] " answer
        [[ "$answer" =~ ^[Yy]$ ]] || { echo "Cancelled."; exit 0; }
    elif schema_exists; then
        echo "Database already set up."
        echo "Seed data and other data may be overwritten if already in database."
        read -r -p "Is this okay? [y/N] " answer
        [[ "$answer" =~ ^[Yy]$ ]] || { echo "Exiting program."; exit 0; }

        app_mysql "$DB_NAME" < ./database/seed.sql

        return
    fi

    # create the database and app user (needs root); skip if app can already log in
    if ! app_mysql "$DB_NAME" -e "SELECT 1" >/dev/null 2>&1; then
        echo "Creating database and app user..."
        run_root_sql ./database/setup.sql
    fi

    echo "Loading schema..."
    app_mysql "$DB_NAME" < ./database/schema.sql

    if $SEED; then
        echo "Loading testing data..."
        app_mysql "$DB_NAME" < ./database/seed.sql
    fi
}

install_deps() {
    for dir in . server client; do
        if [ -f "$dir/package.json" ] && [ ! -d "$dir/node_modules" ]; then
            echo "Installing dependencies in $dir..."
            (cd "$dir" && npm install)
        fi
    done
}

open_browser() {
    local url="$1"
    case "$(uname)" in
        Darwin) open "$url" ;;
        Linux)  xdg-open "$url" >/dev/null 2>&1 || echo "Open $url in your browser." ;;
        *)      echo "Open $url in your browser." ;;
    esac
}

start_app() {
    echo "Starting app, visit 'Source' to view login instructions..."
    (
        until curl -s -o /dev/null http://localhost:5173; do sleep 1; done
        open_browser "http://localhost:5173"
    ) &
    exec npm run dev
}

main() {
    start
    check_requirements
    setup_env
    setup_database
    install_deps
    start_app
}

main