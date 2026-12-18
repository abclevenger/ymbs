import re
import time
import requests

IMG = "https://assets.cdn.filesafe.space/Qox9LgP4rnP1Zvis428l/media/68aa1b19aca9cd247f98e5e1.jpeg"

print("=== HERO IMAGE RESPONSE ===")
t0 = time.time()
r = requests.get(IMG, timeout=60)
dt = time.time() - t0
print("status", r.status_code)
print("content-type", r.headers.get("content-type"))
print("content-length", r.headers.get("content-length"))
print("actual bytes", len(r.content))
print("cache-control", r.headers.get("cache-control"))
print("seconds", round(dt, 3))

print()
print("=== PRODUCTION HTML CHECKS ===")
h = requests.get("https://ymbs.pro/", timeout=40).text
print("html bytes", len(h))
print("mentions seo.ymbs.pro:", h.count("seo.ymbs.pro"))
print("mentions leadconnector:", h.count("leadconnector"))
print("mentions googletagmanager:", h.count("googletagmanager"))
print("preload as=image:", len(re.findall(r'rel="preload"[^>]*as="image"', h)))
for m in re.findall(r'<link[^>]*rel="preload"[^>]*>', h):
    print("  PRELOAD:", m)
print("script tags:", len(re.findall(r"<script", h)))
for m in re.findall(r"<script[^>]*>", h):
    print("  SCRIPT:", m[:160])

print()
print("=== PREVIEW HTML CHECKS ===")
try:
    p = requests.get("https://preview-1776094666446468637.vibepreview.com/", timeout=40).text
    print("preview html bytes", len(p))
    print("preview css:", re.findall(r'href="([^"]*index-[^"]*\.css)"', p))
    print("preview mentions seo.ymbs.pro:", p.count("seo.ymbs.pro"))
except Exception as e:
    print("preview fetch failed:", e)

print()
print("=== PRODUCTION RESPONSE HEADERS ===")
r2 = requests.get("https://ymbs.pro/", timeout=40)
for k in ("server", "cache-control", "content-encoding", "strict-transport-security",
          "x-content-type-options", "referrer-policy", "content-security-policy"):
    print(f"  {k}: {r2.headers.get(k)}")
