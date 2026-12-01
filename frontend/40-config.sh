#!/bin/sh
# Writes the runtime backend URL into config.js when the container starts
echo "window.__API_URL__ = \"${API_URL:-http://localhost:5000}\";" > /usr/share/nginx/html/config.js
