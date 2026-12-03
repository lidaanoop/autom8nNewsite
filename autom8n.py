from flask import Flask, render_template, request, redirect, session, url_for, Response
import os


app = Flask(__name__,template_folder='template')
app.secret_key = os.urandom(24)

# Base URL of the site (no trailing slash). Override with the SITE_URL env var.
SITE_URL = os.environ.get("SITE_URL", "https://autom8n.com").rstrip("/")
SITE_NAME = "AUTOM8N"

# SEO: pages that should be indexed, with their crawl priority.
SITEMAP_PAGES = [
    ("index", 1.0, "weekly"),
    ("autom8redis", 0.8, "monthly"),
    ("docs", 0.7, "monthly"),
    ("contactus", 0.6, "yearly"),
]


@app.context_processor
def inject_seo():
    """Expose the site URL and the canonical URL of the current page."""
    return {
        "site_url": SITE_URL,
        "site_name": SITE_NAME,
        "canonical_url": SITE_URL + request.path,
    }


#Quotes of famous


@app.route("/")
def index():
    return render_template("index.html")

@app.route("/faq")
def docs():
    return render_template("faq.html")

@app.route("/contactus")
def contactus():
    return render_template("contact.html")

@app.route("/autom8redis")
def autom8redis():
    return render_template("autom8redis.html")


@app.route("/robots.txt")
def robots_txt():
    lines = [
        "User-agent: *",
        "Allow: /",
        # /static/ is intentionally crawlable: it holds the CSS/JS Google needs to render pages.
        "",
        "Sitemap: %s/sitemap.xml" % SITE_URL,
        "",
    ]
    return Response("\n".join(lines), mimetype="text/plain")


@app.route("/sitemap.xml")
def sitemap_xml():
    urls = []
    for endpoint, priority, changefreq in SITEMAP_PAGES:
        loc = SITE_URL + url_for(endpoint)
        urls.append(
            "  <url>\n"
            "    <loc>%s</loc>\n"
            "    <changefreq>%s</changefreq>\n"
            "    <priority>%.1f</priority>\n"
            "  </url>" % (loc, changefreq, priority)
        )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )
    return Response(xml, mimetype="application/xml")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=None, debug=True)
