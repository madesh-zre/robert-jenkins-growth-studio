
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import re
import time
from pathlib import Path

DATA_PATH = Path(__file__).parent / "registrations.jsonl"
EMAIL = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")

class Handler(BaseHTTPRequestHandler):
    def _send(self, status, body):
        payload = json.dumps(body).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Access-Control-Allow-Origin", "http://localhost:5174")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.end_headers()
        self.wfile.write(payload)

    def do_OPTIONS(self):
        self._send(200, {"ok": True})

    def do_GET(self):
        if self.path == "/api/health":
            return self._send(200, {"ok": True, "service": "registration"})
        return self._send(404, {"error": "not_found"})

    def do_POST(self):
        if self.path != "/api/register":
            return self._send(404, {"error": "not_found"})

        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length < 8192:
                return self._send(413, {"error": "invalid_body_size"})

            data = json.loads(self.rfile.read(length))

            if not isinstance(data, dict):
                raise ValueError("invalid JSON shape")

            name = data.get("name", "")
            email = data.get("email", "")
            org = data.get("organisation", "")
            consent = data.get("consent", False)

            if not isinstance(name, str) or not 2 <= len(name.strip()) <= 80:
                return self._send(422, {"error": "invalid_name"})

            if not isinstance(email, str) or len(email) > 254 or not EMAIL.fullmatch(email):
                return self._send(422, {"error": "invalid_email"})

            if not isinstance(org, str) or len(org) > 100:
                return self._send(422, {"error": "invalid_organisation"})

            if consent is not True:
                return self._send(422, {"error": "consent_required"})

            record = {
                "name": name.strip(),
                "email": email.strip(),
                "organisation": org.strip(),
                "consent": True,
                "timestamp": int(time.time())
            }

            with DATA_PATH.open("a", encoding="utf-8") as f:
                f.write(json.dumps(record, ensure_ascii=False) + "\n")

            return self._send(201, {
                "ok": True,
                "message": "registration_interest_received"
            })

        except (ValueError, TypeError, json.JSONDecodeError):
            return self._send(400, {"error": "malformed_json"})

    def log_message(self, format, *args):
        print("API", self.address_string(), format % args)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 8765), Handler)
    print("Registration API: http://127.0.0.1:8765/api/health")
    server.serve_forever()
