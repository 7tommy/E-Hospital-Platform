import json
import subprocess
import sys
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import parse_qs, urlparse
import os

class ChatHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            self.send_response(200)
            self.send_header('Content-type', 'text/html')
            self.end_headers()
            
            with open('index.html', 'rb') as f:
                self.wfile.write(f.read())
        elif self.path.endswith('.css'):
            self.send_response(200)
            self.send_header('Content-type', 'text/css')
            self.end_headers()
            
            with open(self.path[1:], 'rb') as f:
                self.wfile.write(f.read())
        elif self.path.endswith('.js'):
            self.send_response(200)
            self.send_header('Content-type', 'application/javascript')
            self.end_headers()
            
            with open(self.path[1:], 'rb') as f:
                self.wfile.write(f.read())
        else:
            self.send_response(404)
            self.end_headers()
    
    def do_POST(self):
        if self.path == '/api/chat':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                user_message = data.get('message', '')
                
                if not user_message:
                    self.send_error_response('No message provided')
                    return
                
                # Call the test.py script with the user message
                result = self.call_test_script(user_message)
                
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
                self.send_header('Access-Control-Allow-Headers', 'Content-Type')
                self.end_headers()
                
                response_data = {
                    'response': result.get('response', 'Sorry, I encountered an error.'),
                    'success': result.get('success', False)
                }
                
                self.wfile.write(json.dumps(response_data).encode('utf-8'))
                
            except Exception as e:
                print(f"Error processing request: {e}")
                self.send_error_response('Internal server error')
        else:
            self.send_response(404)
            self.end_headers()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
    
    def call_test_script(self, message):
        try:
            # Escape the message for command line
            escaped_message = message.replace('"', '\\"').replace("'", "\\'")
            
            # Call test.py with the message as argument
            result = subprocess.run(
                [sys.executable, 'test.py', escaped_message],
                capture_output=True,
                text=True,
                timeout=30  # 30 second timeout
            )
            
            if result.returncode == 0:
                try:
                    return json.loads(result.stdout.strip())
                except json.JSONDecodeError:
                    return {
                        'success': False,
                        'response': 'Error parsing response from AI service'
                    }
            else:
                return {
                    'success': False,
                    'response': f'Script error: {result.stderr}'
                }
                
        except subprocess.TimeoutExpired:
            return {
                'success': False,
                'response': 'Request timed out. Please try again.'
            }
        except Exception as e:
            return {
                'success': False,
                'response': f'Error calling AI service: {str(e)}'
            }
    
    def send_error_response(self, message):
        self.send_response(400)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        
        error_data = {
            'error': message,
            'success': False
        }
        
        self.wfile.write(json.dumps(error_data).encode('utf-8'))
    
    def log_message(self, format, *args):
        # Suppress logging for cleaner output
        pass

def run_server(port=8080):
    server_address = ('', port)
    httpd = HTTPServer(server_address, ChatHandler)
    print(f"🚀 Starting Simple Chat Server...")
    print(f"📱 Open your browser and go to: http://localhost:{port}")
    print(f"🔧 API endpoint: http://localhost:{port}/api/chat")
    print(f"🐍 Using test.py as backend")
    print("Press Ctrl+C to stop the server")
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 Server stopped")
        httpd.server_close()

if __name__ == '__main__':
    run_server()
