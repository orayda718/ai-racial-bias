#!/usr/bin/env python3
"""Export all written content on the site into one document for Turnitin.

Usage (from the repo folder):
    python3 tools/export_transcript.py

Writes transcript/Calipers-to-Code-transcript.html and, on macOS,
converts it to transcript/Calipers-to-Code-transcript.docx using the
built-in `textutil` tool. Uses only the Python standard library.
"""
import html
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "transcript"

PAGES = [
    ("index.html", "Introduction"),
    ("history.html", "Chapter 01: Measuring the Body"),
    ("machine.html", "Chapter 02: Inside the Machine"),
    ("evidence.html", "Chapter 03: The Evidence"),
    ("harms.html", "Chapter 04: When the Match Is Wrong"),
    ("canada.html", "Chapter 05: Closer to Home"),
    ("futures.html", "Chapter 06: Refusal & Futures"),
    ("media.html", "Watch, Listen & Read"),
    ("reflection.html", "Reflection & Process Journal"),
    ("references.html", "References"),
    ("accessibility.html", "Accessibility Statement"),
]

# Text that lives inside the interactive labs (JavaScript data)
LAB_DATA = {
    "machine.html": "assets/js/machine.js",
    "evidence.html": "assets/js/evidence.js",
    "harms.html": "assets/js/harms.js",
    "canada.html": "assets/js/canada.js",
    "futures.html": "assets/js/futures.js",
    "media.html": "assets/js/media-data.js",
}
KEYS = r"(?:title|name|desc|why|body|law|label|note|connects|creator|place)"

BLOCK = {"p", "h1", "h2", "h3", "h4", "li", "legend", "summary", "blockquote", "figcaption", "button", "dt", "dd"}
SKIP = {"script", "style", "svg", "nav", "noscript"}


class TextGrab(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.buf, self.skip, self.stack = [], [], 0, []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in SKIP or a.get("aria-hidden") == "true" or "sr-only" in (a.get("class") or ""):
            if tag not in {"br", "img", "input"}:
                self.skip += 1
                self.stack.append(tag)
            return
        if self.skip:
            if tag not in {"br", "img", "input"}:
                self.stack.append(tag)
            return
        if tag in BLOCK:
            self.flush()
            self.cur = tag
        if tag == "img" and a.get("alt"):
            self.buf.append(f"[Image: {a['alt']}]")
        if a.get("role") == "img" and a.get("aria-label"):
            self.flush()
            self.out.append(("p", f"[Illustration: {a['aria-label']}]"))

    def handle_endtag(self, tag):
        if self.stack and self.stack[-1] == tag:
            self.stack.pop()
            if tag in SKIP or self.skip:
                self.skip = max(0, self.skip - 1) if not self.stack or tag in SKIP else self.skip
            return
        if tag in BLOCK:
            self.flush(tag)

    def handle_data(self, data):
        if not self.skip:
            self.buf.append(data)

    def flush(self, tag="p"):
        text = re.sub(r"\s+", " ", "".join(self.buf)).strip()
        if text:
            self.out.append((tag, text))
        self.buf = []


def page_text(path):
    raw = path.read_text(encoding="utf-8")
    raw = re.sub(r"<!--.*?-->", "", raw, flags=re.S)
    main = re.search(r"<main.*?</main>", raw, flags=re.S)
    p = TextGrab()
    p.feed(main.group(0) if main else raw)
    p.flush()
    seen, rows = set(), []
    for tag, t in p.out:
        if (tag, t) not in seen:
            seen.add((tag, t))
            rows.append((tag, t))
    return rows


def lab_text(js_path):
    src = js_path.read_text(encoding="utf-8")
    items = []
    for m in re.finditer(KEYS + r"""\s*:\s*(['"])((?:\\.|(?!\1).)*)\1""", src):
        s = m.group(2).replace("\\'", "'").replace('\\"', '"')
        s = re.sub(r"<[^>]+>", "", s).strip()
        if len(s) > 2:
            items.append(s)
    return items


def build():
    OUT.mkdir(exist_ok=True)
    parts = ["<html><head><meta charset='utf-8'><title>Calipers to Code: Transcript</title></head><body>",
             "<h1>Calipers to Code: How AI Inherits the Science of Race</h1>",
             "<p>Full transcript of all written content on the website, including text inside interactive activities. "
             "Prepared for ANTHRO 2278A Enhanced Contribution submission.</p>"]
    words = 0
    for fname, label in PAGES:
        f = ROOT / fname
        if not f.exists():
            continue
        parts.append(f"<h1>{html.escape(label)}</h1>")
        for tag, t in page_text(f):
            words += len(t.split())
            h = {"h1": "h2", "h2": "h2", "h3": "h3", "h4": "h4"}.get(tag)
            parts.append(f"<{h}>{html.escape(t)}</{h}>" if h else f"<p>{html.escape(t)}</p>")
        if fname in LAB_DATA:
            extra = lab_text(ROOT / LAB_DATA[fname])
            if extra:
                parts.append("<h3>Text inside the interactive activities on this page</h3>")
                for t in extra:
                    words += len(t.split())
                    parts.append(f"<p>{html.escape(t)}</p>")
    parts.append("</body></html>")
    out_html = OUT / "Calipers-to-Code-transcript.html"
    out_html.write_text("\n".join(parts), encoding="utf-8")
    print(f"Wrote {out_html.relative_to(ROOT)}  (~{words:,} words)")
    if sys.platform == "darwin":
        out_docx = OUT / "Calipers-to-Code-transcript.docx"
        subprocess.run(["textutil", "-convert", "docx", str(out_html), "-output", str(out_docx)], check=True)
        print(f"Wrote {out_docx.relative_to(ROOT)}")


if __name__ == "__main__":
    build()
