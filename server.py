#!/usr/bin/env python3
"""
Simple HTTP Server for Nyaruguru District Website
Run: python server.py
Then open: http://localhost:8000
"""

import http.server
import socketserver
import os

PORT = 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"✅ Server running at http://localhost:{PORT}")
    print(f"📂 Serving files from: {os.getcwd()}")
    print(f"🌐 Open your browser and go to: http://localhost:{PORT}")
    print(f"⏹️  Press Ctrl+C to stop the server")
    httpd.serve_forever()
