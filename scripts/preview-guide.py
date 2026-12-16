"""Serve the assembled website and handbook on loopback, including directory indexes."""
from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re


class GuideHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self):
        # Browsers seek in recordings with single byte ranges. SimpleHTTPRequestHandler
        # otherwise serves the entire file, which makes the scrubber reset to zero.
        path = Path(self.translate_path(self.path))
        if path.suffix not in {".mp4", ".webm"} or not path.is_file():
            return super().do_GET()
        match = re.fullmatch(r"bytes=(\d{0,18})-(\d{0,18})", self.headers.get("Range", ""))
        if not match or not any(match.groups()):
            return super().do_GET()
        start, end = match.groups()
        size = path.stat().st_size
        first = int(start) if start else max(size - int(end), 0)
        last = min(int(end), size - 1) if start and end else size - 1
        if first > last:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        with path.open("rb") as media:
            self.send_response(206)
            self.send_header("Content-Type", self.guess_type(str(path)))
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Content-Range", f"bytes {first}-{last}/{size}")
            self.send_header("Content-Length", str(last - first + 1))
            self.end_headers()
            media.seek(first)
            self.wfile.write(media.read(last - first + 1))

    def log_request(self, code="-", size="-"):
        if str(code).startswith(("4", "5")):
            super().log_request(code, size)


class GuideServer(ThreadingHTTPServer):
    # A cold visit loads local search, chapter chunks and screenshots in parallel.
    request_queue_size = 128


if __name__ == "__main__":
    parser = ArgumentParser()
    parser.add_argument("--port", type=int, default=4173)
    dist = Path(__file__).resolve().parents[1] / "docs/.vitepress/dist"
    if not (dist / "docs/index.html").is_file():
        parser.error("Build the site first with npm run build")
    handler = partial(GuideHandler, directory=str(dist))
    with GuideServer(("127.0.0.1", parser.parse_args().port), handler) as server:
        print(f"http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
