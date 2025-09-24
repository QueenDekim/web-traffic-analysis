#!/bin/sh
# wait-for-it.sh: wait for a host and port to be available before executing a command

set -e

host="$1"
shift
port="$1"
shift

until nc -z "$host" "$port"; do
  >&2 echo "Postgres is unavailable - sleeping"
  sleep 1
done

# Shift away the '--' separator
shift

>&2 echo "Postgres is up - executing command: $@"
exec "$@"

