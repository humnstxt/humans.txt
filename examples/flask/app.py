# Flask: serves /humans.txt. "Last update" is the date the server started (your last deploy).
from datetime import datetime, timezone

from flask import Flask, Response

app = Flask(__name__)

TEAM = [
    {"role": "Developer", "name": "Alex Doe", "website": "https://alex.example", "from": "Lisbon, Portugal"},
    {"role": "Designer", "name": "Sam Rivera", "website": "https://sam.example", "from": "Mexico City, Mexico"},
]
LAST_UPDATE = datetime.now(timezone.utc).strftime("%Y/%m/%d")


@app.get("/humans.txt")
def humans_txt():
    lines = ["/* TEAM */", ""]
    for p in TEAM:
        lines += [f"\t{p['role']}: {p['name']}", f"\tWebsite: {p['website']}", f"\tFrom: {p['from']}", ""]
    lines += ["/* SITE */", "", f"\tLast update: {LAST_UPDATE}", "\tLanguage: English", "\tComponents: Flask", ""]
    return Response("\n".join(lines), mimetype="text/plain")  # Flask adds charset=utf-8
