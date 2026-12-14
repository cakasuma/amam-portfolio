"""After npm run build, run with Python Playwright and Chromium installed."""
import json
import os
import subprocess
import threading
import time
import unittest
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.request import urlopen

from playwright.sync_api import sync_playwright


class Provider(BaseHTTPRequestHandler):
    def do_POST(self):
        self.server.calls += 1
        self.rfile.read(int(self.headers["Content-Length"]))
        status, body = self.server.reply
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(body).encode())

    def log_message(self, *args):
        pass


@contextmanager
def application(provider, key):
    env = dict(os.environ, RESEND_API_KEY=key, RESEND_BASE_URL=provider,
               CONTACT_EMAIL="owner@example.invalid", RESEND_FROM_EMAIL="site@example.invalid")
    process = subprocess.Popen(["node_modules/.bin/next", "start", "-H", "127.0.0.1",
                                "-p", "4317"], env=env)
    try:
        for _ in range(100):
            if process.poll() is not None:
                raise RuntimeError("Local server exited")
            try:
                with urlopen("http://127.0.0.1:4317/en/contact", timeout=2):
                    break
            except OSError:
                time.sleep(0.1)
        yield
    finally:
        process.terminate()
        process.wait(timeout=10)


class ContactFormTest(unittest.TestCase):
    def test_submissions(self):
        with ThreadingHTTPServer(("127.0.0.1", 0), Provider) as provider, sync_playwright() as pw:
            threading.Thread(target=provider.serve_forever, daemon=True).start()
            self.addCleanup(provider.shutdown)
            provider.calls = 0
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
            page = browser.new_page()
            base = f"http://127.0.0.1:{provider.server_port}"
            for key, cases in [
                ("local-test", [("en", 200, {"id": "accepted"}, 200),
                                ("id", 403, {"message": "rejected"}, 502),
                                ("en", 200, {}, 502)]),
                ("", [("id", 200, {}, 503)]),
            ]:
                with application(base, key):
                    for locale, status, body, expected in cases:
                        with self.subTest(locale=locale, expected=expected, provider=status):
                            provider.reply = status, body
                            before = provider.calls
                            page.goto(f"http://127.0.0.1:4317/{locale}/contact")
                            for field, value in dict(name="Local Test", email="test@example.invalid",
                                                     subject="Contact check", message="Local test message").items():
                                page.locator("#" + field).fill(value)
                            with page.expect_response(lambda r: r.url.endswith("/api/contact")) as sent:
                                page.locator('button[type="submit"]').click()
                            response = sent.value
                            self.assertEqual(response.status, expected)
                            self.assertIn("x-ratelimit-remaining", response.headers)
                            self.assertEqual(provider.calls - before, int(bool(key)))
                            with open(f"src/app/i18n/locales/{locale}/contact.json") as labels:
                                copy = json.load(labels)["form"]
                            page.get_by_text(copy["success" if expected == 200 else "delivery-failure"],
                                             exact=True).wait_for()
                            self.assertEqual(page.locator("#message").input_value(),
                                             "" if expected == 200 else "Local test message")
            browser.close()


if __name__ == "__main__":
    unittest.main()
