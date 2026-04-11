#!/usr/bin/env python3
import http.server
import os

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    def log_message(self, fmt, *args):
        print(fmt % args)

with http.server.HTTPServer(("", PORT), Handler) as httpd:
    print(f"Serving Aussie Prime Farms at http://localhost:{PORT}")
    httpd.serve_forever()
