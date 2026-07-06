#!/usr/bin/env python3
"""Kleiner Dev-Server für das Gieseker-Redesign (http://127.0.0.1:8347)."""
import os
import sys

# In das Projektverzeichnis wechseln, bevor http.server geladen wird —
# das Modul ruft beim Import os.getcwd() auf, was in einer Sandbox ohne
# gültiges Arbeitsverzeichnis fehlschlägt.
os.chdir(os.path.dirname(os.path.abspath(sys.argv[0])) or ".")

import http.server
import socketserver

PORT = 8347

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as httpd:
    httpd.allow_reuse_address = True
    print(f"Gieseker-Redesign läuft auf http://127.0.0.1:{PORT}")
    httpd.serve_forever()
