import re
import requests

h = requests.get("https://ymbs.pro/", timeout=40).text

print("=== modulepreload hrefs ===")
for u in re.findall(r'<link rel="modulepreload"[^>]*href="([^"]+)"', h):
    print(u)

print("=== hero-ridge count in HTML ===", h.count("hero-ridge"))

css_url = re.search(r'href="(https://ymbs\.pro/assets/index-[^"]+\.css)"', h).group(1)
print("=== CSS ===", css_url)
css = requests.get(css_url, timeout=40).text
print("css bytes", len(css))

i = css.find("#hero-ridge")
print("hero-ridge idx", i)
if i >= 0:
    print(repr(css[max(0, i - 500):i + 800]))

print("=== image urls in css ===")
print(sorted(set(re.findall(r"https://assets\.cdn\.filesafe\.space/[^)\"']+", css))))
