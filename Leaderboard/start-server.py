#!/usr/bin/env python3
import http.server
import socketserver
import socket
import webbrowser
from pathlib import Path

PORT = 8000

def get_local_ip():
    try:
        # Connect to a remote server to get local IP
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except:
        return "localhost"

# Change to the script's directory
script_dir = Path(__file__).parent
import os
os.chdir(script_dir)

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    local_ip = get_local_ip()
    print(f"🚀 EBA Bootcamp Leaderboard Server Started!")
    print(f"📱 Dashboard URL: http://{local_ip}:{PORT}/dashboard.html")
    print(f"⚙️  Admin URL: http://{local_ip}:{PORT}/admin.html")
    print(f"🌐 Local URL: http://localhost:{PORT}/dashboard.html")
    print(f"📡 Share this URL with participants: http://{local_ip}:{PORT}/dashboard.html")
    print(f"🛑 Press Ctrl+C to stop the server")
    
    # Open dashboard in browser
    webbrowser.open(f"http://localhost:{PORT}/dashboard.html")
    
    httpd.serve_forever()