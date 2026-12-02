# Django: a view for /humans.txt. Wire it up in urls.py (see the file next to this one).
# "Last update" is the date the server started (your last deploy).
from datetime import datetime, timezone

from django.http import HttpResponse
from django.views.decorators.http import require_GET

TEAM = [
    {"role": "Developer", "name": "Alex Doe", "website": "https://alex.example", "from": "Lisbon, Portugal"},
    {"role": "Designer", "name": "Sam Rivera", "website": "https://sam.example", "from": "Mexico City, Mexico"},
]
LAST_UPDATE = datetime.now(timezone.utc).strftime("%Y/%m/%d")


@require_GET
def humans_txt(request):
    lines = ["/* TEAM */", ""]
    for p in TEAM:
        lines += [f"\t{p['role']}: {p['name']}", f"\tWebsite: {p['website']}", f"\tFrom: {p['from']}", ""]
    lines += ["/* SITE */", "", f"\tLast update: {LAST_UPDATE}", "\tLanguage: English", "\tComponents: Django", ""]
    return HttpResponse("\n".join(lines), content_type="text/plain; charset=utf-8")
