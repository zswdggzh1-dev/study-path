#!/bin/zsh
cd -- "${0:A:h}" || exit 1
site_url="http://127.0.0.1:5173"
if /usr/bin/curl --silent --fail --max-time 2 "$site_url/src/styles.css" | /usr/bin/grep -q -- --app-css-ready; then
  /usr/bin/open "$site_url"
  exit 0
fi
/usr/bin/perl server.pl &
study_path_server_pid=$!
trap 'kill "$study_path_server_pid" 2>/dev/null' EXIT INT TERM
for attempt in {1..30}; do
  if /usr/bin/curl --silent --fail --max-time 2 "$site_url/src/styles.css" | /usr/bin/grep -q -- --app-css-ready; then
    /usr/bin/open "$site_url"
    wait "$study_path_server_pid"
    exit $?
  fi
  /bin/kill -0 "$study_path_server_pid" 2>/dev/null || break
  /bin/sleep 0.1
done
print "Could not start the local server. You can open index.html directly."
wait "$study_path_server_pid"
