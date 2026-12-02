<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/humnstxt/humans.txt/main/assets/logo-dark.svg">
  <img src="https://raw.githubusercontent.com/humnstxt/humans.txt/main/assets/logo.svg" alt="humans.txt logo" width="96" height="96">
</picture>

# humans.txt

### Credit the people behind your website

Everything you need to publish a `humans.txt`: what it is, why it's worth it, samples to download,<br>
copy-paste setup for Next.js, PHP, WordPress, Django, Nginx and 15 more, and a way to build it from git.

[![Samples](https://github.com/humnstxt/humans.txt/actions/workflows/check-samples.yml/badge.svg)](https://github.com/humnstxt/humans.txt/actions/workflows/check-samples.yml)
[![humanstxt.org](https://img.shields.io/badge/convention-humanstxt.org-4f46e5.svg)](https://humanstxt.org)
[![License: MIT-0](https://img.shields.io/badge/license-MIT--0-green.svg)](LICENSE)

**what it is** · **why** · **6 samples** · **format guide** · **20 setups** · **build from git** · **FAQ**

[Quick start](#-quick-start-in-3-steps) · [Download](#%EF%B8%8F-download-a-sample) · [Format](#-the-format) · [Setup](#%EF%B8%8F-setup-for-your-framework-or-server) · [From git](#-build-it-from-git-history) · [FAQ](#-faq) · [References](#-references)

⭐ **Star this repo** if it helps &nbsp;·&nbsp; 🧩 **[Add your framework](CONTRIBUTING.md)** &nbsp;·&nbsp; 💖 **[Sponsor](#-sponsors)**

</div>

---

## 💡 What is humans.txt?

`humans.txt` is a plain text file at the root of a website that says **who made it**: the developers, designers, writers and everyone else who helped, plus a few notes about how the site was built.

```
https://example.com/humans.txt
```

Websites already have `robots.txt`, a file written for machines. `humans.txt` is the one written for people. The idea comes from [humanstxt.org](https://humanstxt.org), started in 2011 by a small team in Spain: _"We are people, not machines."_

```txt
/* TEAM */

	Developer: Alex Doe
	Website: https://alex.example
	From: Lisbon, Portugal

/* SITE */

	Last update: 2026/12/01
	Language: English
	Standards: HTML5, CSS3
```

<p align="center">
  <img src="https://raw.githubusercontent.com/humnstxt/humans.txt/main/assets/anatomy.png" alt="A humans.txt file with an intro line, a TEAM section listing people with roles, websites and locations, a THANKS section, and a SITE section with the last update date, languages, standards and tools" width="820">
</p>

### robots.txt, security.txt and humans.txt

| File | Written for | Says |
|---|---|---|
| `robots.txt` | Crawlers | Which pages bots may visit |
| `/.well-known/security.txt` | Security researchers | How to report a vulnerability |
| **`humans.txt`** | **People** | **Who built this site, and how** |

## 🎯 Why should you use it?

humans.txt is optional and informal: no browser or search engine requires it. People publish it because it's **quick, kind and useful**:

| | Why it matters |
|---|---|
| 🙌 **Give credit** | Clients often don't want names in the footer. humans.txt credits the team without touching the design. |
| 💼 **Recruit** | Developers who open humans.txt are exactly the people you want to hire. [GOV.UK](https://www.gov.uk/humans.txt) uses it to link to its jobs page. |
| 🔍 **Show how it's built** | Listing your standards and tools tells other developers (and future you) what's under the hood. |
| ❤️ **Thank people** | Translators, testers, open-source projects, the photographer: a place to say thanks that won't clutter the site. |
| 🧑‍💻 **Show your culture** | A friendly intro or some ASCII art is a small, human touch. [Netflix](https://www.netflix.com/humans.txt) draws its logo in text. |
| ⏱️ **Costs nothing** | One text file. Five minutes. No code changes, no performance cost. |

### Who publishes one

- **Google:** [google.com/humans.txt](https://www.google.com/humans.txt) credits the "large team of engineers, designers, researchers, robots, and others".
- **GOV.UK:** [gov.uk/humans.txt](https://www.gov.uk/humans.txt) names the team and links to jobs.
- **Netflix:** [netflix.com/humans.txt](https://www.netflix.com/humans.txt) is ASCII art.
- **humanstxt.org:** [humanstxt.org/humans.txt](https://humanstxt.org/humans.txt) is the original, with the whole team and its translators.

### Good to know before you start

- **It doesn't affect SEO.** Search engines don't use humans.txt for ranking. Publish it for people, not for search.
- **It's public.** Only list people who agree to be listed, and write emails as `name [at] example.com` to avoid spam bots.
- **Keep it current.** Update `Last update` when the team or the site changes. An old file is worse than none.

## 🚀 Quick start in 3 steps

1. **Download a sample** ([small team](https://raw.githubusercontent.com/humnstxt/humans.txt/main/samples/small-team/humans.txt) is a good start) and replace the example people with yours.
2. **Save it as `humans.txt`** in UTF-8, in your site's root or public folder, next to `robots.txt`.
3. **Link it** from your pages' `<head>` (optional, but recommended):

```html
<link rel="author" type="text/plain" href="/humans.txt">
```

Then open `https://your-site/humans.txt` to check it. That's it.

## ⬇️ Download a sample

Every sample follows the [humanstxt.org](https://humanstxt.org/Standard.html) conventions and is checked automatically. The people in them are made up: replace them with yours.

| Sample | Best for | Download |
|---|---|---|
| **Minimal** | The smallest useful file: one person and the basics | [View](samples/minimal/humans.txt) · [⬇ Download](https://raw.githubusercontent.com/humnstxt/humans.txt/main/samples/minimal/humans.txt) |
| **Small team** ⭐ | Studios, startups and agencies: team, thanks and site details | [View](samples/small-team/humans.txt) · [⬇ Download](https://raw.githubusercontent.com/humnstxt/humans.txt/main/samples/small-team/humans.txt) |
| **Company** | Larger organizations: teams instead of names, a hiring link, a security contact | [View](samples/company/humans.txt) · [⬇ Download](https://raw.githubusercontent.com/humnstxt/humans.txt/main/samples/company/humans.txt) |
| **Open source** | Project sites: maintainers, contributors, sponsors and translators | [View](samples/open-source/humans.txt) · [⬇ Download](https://raw.githubusercontent.com/humnstxt/humans.txt/main/samples/open-source/humans.txt) |
| **Personal** | Portfolios, blogs and side projects | [View](samples/personal/humans.txt) · [⬇ Download](https://raw.githubusercontent.com/humnstxt/humans.txt/main/samples/personal/humans.txt) |
| **ASCII art** | Anyone who wants a fun header | [View](samples/ascii-art/humans.txt) · [⬇ Download](https://raw.githubusercontent.com/humnstxt/humans.txt/main/samples/ascii-art/humans.txt) |

Or from the command line:

```sh
curl -o humans.txt https://raw.githubusercontent.com/humnstxt/humans.txt/main/samples/small-team/humans.txt
```

<details>
<summary><b>Preview: the small team sample</b></summary>

```txt
/* TEAM */

	Lead developer: Alex Doe
	Website: https://alex.example
	From: Lisbon, Portugal

	Designer: Sam Rivera
	Website: https://sam.example
	From: Mexico City, Mexico

	Copywriter: Priya Nair
	Contact: priya [at] example.com
	From: Bengaluru, India

/* THANKS */

	Photography: Jordan Lee
	Website: https://jordan.example

	Everyone who tested the beta and sent feedback.

/* SITE */

	Last update: 2026/12/01
	Language: English / Español
	Doctype: HTML5
	Standards: HTML5, CSS3, WCAG 2.2 AA
	Components: Astro, Tailwind CSS
	Software: Visual Studio Code, Figma, Git
```

</details>

## 📋 The format

humans.txt is deliberately loose: it's text for people, so there are no strict rules. These conventions from [humanstxt.org](https://humanstxt.org/Standard.html) make it easy to read:

**The file**
- Named `humans.txt`, always lowercase, at the root of the site (`/humans.txt`).
- Saved as **UTF-8**, so names like _José_, _Zoë_ or _Łukasz_ show correctly.
- Sections start with a heading in CSS comment style: `/* TEAM */`, `/* THANKS */`, `/* SITE */`. You can add your own, like `/* MAINTAINERS */`.
- Inside a section, one `Label: value` per line, usually indented with a tab, and a blank line between people.

**The sections**

| Section | What goes in it | Common lines |
|---|---|---|
| Intro (optional) | A sentence or two before the first section, or ASCII art | `We're hiring: https://example.com/careers` |
| `/* TEAM */` | Everyone who built the site | `Developer: Name` (any role works as the label), `Website:`, `Contact:`, `GitHub:`, `Mastodon:`, `From:` or `Location:` |
| `/* THANKS */` | People, projects and tools that helped | `Name: role or link`, or plain sentences |
| `/* SITE */` | Facts about the site | `Last update: YYYY/MM/DD`, `Language:`, `Doctype:`, `Standards:`, `Components:`, `Software:` |

**Tips**

| ✅ Do | ❌ Avoid |
|---|---|
| Ask people before listing them | Listing people who left or didn't agree |
| `Contact: name [at] example.com` | Plain email addresses that spam bots can harvest |
| `Last update: 2026/12/01` (the convention's format) | Leaving the date years out of date |
| Credit roles: copywriting, accessibility, QA, translation | Only crediting developers |
| Link to a careers page if you're hiring | Marketing copy: it's a credits file, not an ad |
| Save as UTF-8 | Other encodings that garble accented names |

## 🛠️ Setup for your framework or server

**The simplest way works almost everywhere:** save `humans.txt` in your site's public folder. Every dynamic example below is also in the [`examples/`](examples) folder, ready to download.

> **Static or dynamic?** A static file is simplest. A dynamic route lets you build the team from data (a CMS, your user list, a config file) and set `Last update` to the date of your last deploy.

### Frameworks with a public folder

Drop the file into the folder below. No code needed.

| Framework | Put the file at |
|---|---|
| Next.js | `public/humans.txt` |
| Nuxt | `public/humans.txt` |
| Astro | `public/humans.txt` |
| SvelteKit | `static/humans.txt` |
| Vite, React, Vue, Angular (static builds) | `public/humans.txt` |
| Gatsby | `static/humans.txt` |
| Hugo | `static/humans.txt` |
| Jekyll / GitHub Pages | `humans.txt` in the root (published as-is) |
| Eleventy | `humans.txt`, plus `eleventyConfig.addPassthroughCopy("humans.txt")` |
| Laravel | `public/humans.txt` |
| Rails | `public/humans.txt` |
| Django | your static root, or the [view below](#django) |
| ASP.NET Core | `wwwroot/humans.txt` |
| Spring Boot | `src/main/resources/static/humans.txt` |

### Link it from your pages

Add this to the `<head>` of every page, so people (and tools) can find the file:

```html
<link rel="author" type="text/plain" href="/humans.txt">
```

<details>
<summary><b>Next.js</b> (metadata API)</summary>

In `app/layout.tsx`:

```ts
export const metadata = {
  authors: [{ url: '/humans.txt' }],   // renders <link rel="author" href="/humans.txt">
};
```
</details>

<details>
<summary><b>WordPress</b></summary>

The [WordPress example](#wordpress) adds the link for you. To add it on its own, put this in your theme's `functions.php`:

```php
add_action('wp_head', function () {
    echo '<link rel="author" type="text/plain" href="' . esc_url(home_url('/humans.txt')) . '">' . "\n";
});
```
</details>

### Dynamic examples

<details>
<summary><b>Next.js</b> (App Router route, built at deploy time)</summary>

`app/humans.txt/route.ts`:

```ts
export const dynamic = 'force-static';   // built once, so "Last update" = your last deploy

const team = [
  { role: 'Developer', name: 'Alex Doe', website: 'https://alex.example', from: 'Lisbon, Portugal' },
  { role: 'Designer', name: 'Sam Rivera', website: 'https://sam.example', from: 'Mexico City, Mexico' },
];

export function GET() {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '/');
  const lines = ['/* TEAM */', ''];
  for (const p of team) {
    lines.push(`\t${p.role}: ${p.name}`, `\tWebsite: ${p.website}`, `\tFrom: ${p.from}`, '');
  }
  lines.push('/* SITE */', '', `\tLast update: ${today}`, '\tLanguage: English', '\tComponents: Next.js, React', '');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
```

📁 [examples/nextjs](examples/nextjs)
</details>

<details>
<summary><b>Express</b> (Node.js)</summary>

```js
const team = [
  { role: 'Developer', name: 'Alex Doe', website: 'https://alex.example', from: 'Lisbon, Portugal' },
  { role: 'Designer', name: 'Sam Rivera', website: 'https://sam.example', from: 'Mexico City, Mexico' },
];
const lastUpdate = new Date().toISOString().slice(0, 10).replace(/-/g, '/');   // server start = last deploy

const humansTxt = [
  '/* TEAM */',
  '',
  ...team.flatMap((p) => [`\t${p.role}: ${p.name}`, `\tWebsite: ${p.website}`, `\tFrom: ${p.from}`, '']),
  '/* SITE */',
  '',
  `\tLast update: ${lastUpdate}`,
  '\tLanguage: English',
  '',
].join('\n');

app.get('/humans.txt', (req, res) => res.type('text/plain; charset=utf-8').send(humansTxt));
```

📁 [examples/express](examples/express)
</details>

<details>
<summary><b>PHP</b> (plain PHP with Apache)</summary>

`humans.php`:

```php
<?php
$team = [
    ['role' => 'Developer', 'name' => 'Alex Doe', 'website' => 'https://alex.example', 'from' => 'Lisbon, Portugal'],
    ['role' => 'Designer', 'name' => 'Sam Rivera', 'website' => 'https://sam.example', 'from' => 'Mexico City, Mexico'],
];

header('Content-Type: text/plain; charset=utf-8');

echo "/* TEAM */\n\n";
foreach ($team as $p) {
    echo "\t{$p['role']}: {$p['name']}\n\tWebsite: {$p['website']}\n\tFrom: {$p['from']}\n\n";
}
echo "/* SITE */\n\n";
echo "\tLast update: " . gmdate('Y/m/d', filemtime(__FILE__)) . "\n";
echo "\tLanguage: English\n";
```

`.htaccess` in the same folder:

```apache
RewriteEngine On
RewriteRule ^humans\.txt$ humans.php [L]
```

📁 [examples/php](examples/php)
</details>

<details>
<summary><b>Laravel</b></summary>

Static: `public/humans.txt`. Dynamic, in `routes/web.php`:

```php
Route::get('/humans.txt', function () {
    $team = [
        ['role' => 'Developer', 'name' => 'Alex Doe', 'website' => 'https://alex.example', 'from' => 'Lisbon, Portugal'],
        ['role' => 'Designer', 'name' => 'Sam Rivera', 'website' => 'https://sam.example', 'from' => 'Mexico City, Mexico'],
    ];

    $lines = ["/* TEAM */", ""];
    foreach ($team as $p) {
        array_push($lines, "\t{$p['role']}: {$p['name']}", "\tWebsite: {$p['website']}", "\tFrom: {$p['from']}", "");
    }
    $lastUpdate = date('Y/m/d', filemtime(base_path('composer.lock')));
    array_push($lines, "/* SITE */", "", "\tLast update: {$lastUpdate}", "\tLanguage: English", "\tComponents: Laravel", "");

    return response(implode("\n", $lines), 200)->header('Content-Type', 'text/plain; charset=utf-8');
});
```

📁 [examples/laravel](examples/laravel)
</details>

<details id="wordpress">
<summary><b>WordPress</b> (lists your authors automatically, no plugin to install)</summary>

Save as `wp-content/mu-plugins/humans-txt.php`. It lists every user who has published a post, uses your latest post date as `Last update`, and adds the `<link rel="author">` tag:

```php
<?php
/**
 * Plugin Name: humans.txt
 * Description: Serves /humans.txt with the site's authors, and adds <link rel="author"> to every page.
 */

add_action('init', function () {
    $path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
    if ($path !== '/humans.txt') {
        return;
    }

    header('Content-Type: text/plain; charset=utf-8');
    echo "/* TEAM */\n\n";
    foreach (get_users(['has_published_posts' => true]) as $user) {
        echo "\tAuthor: {$user->display_name}\n";
        if ($user->user_url) {
            echo "\tWebsite: {$user->user_url}\n";
        }
        echo "\n";
    }

    $latest = get_lastpostmodified('gmt');
    echo "/* SITE */\n\n";
    echo "\tLast update: " . ($latest ? gmdate('Y/m/d', strtotime($latest)) : gmdate('Y/m/d')) . "\n";
    echo "\tLanguage: " . get_bloginfo('language') . "\n";
    echo "\tSoftware: WordPress\n";
    exit;
});

add_action('wp_head', function () {
    echo '<link rel="author" type="text/plain" href="' . esc_url(home_url('/humans.txt')) . '">' . "\n";
});
```

Prefer a static file? Upload `humans.txt` to your WordPress root folder (next to `wp-config.php`).

📁 [examples/wordpress](examples/wordpress)
</details>

<details id="django">
<summary><b>Django</b></summary>

`views.py`:

```python
from datetime import datetime, timezone

from django.http import HttpResponse
from django.views.decorators.http import require_GET

TEAM = [
    {"role": "Developer", "name": "Alex Doe", "website": "https://alex.example", "from": "Lisbon, Portugal"},
    {"role": "Designer", "name": "Sam Rivera", "website": "https://sam.example", "from": "Mexico City, Mexico"},
]
LAST_UPDATE = datetime.now(timezone.utc).strftime("%Y/%m/%d")  # server start = last deploy


@require_GET
def humans_txt(request):
    lines = ["/* TEAM */", ""]
    for p in TEAM:
        lines += [f"\t{p['role']}: {p['name']}", f"\tWebsite: {p['website']}", f"\tFrom: {p['from']}", ""]
    lines += ["/* SITE */", "", f"\tLast update: {LAST_UPDATE}", "\tLanguage: English", ""]
    return HttpResponse("\n".join(lines), content_type="text/plain; charset=utf-8")
```

`urls.py`:

```python
from django.urls import path
from .views import humans_txt

urlpatterns = [path("humans.txt", humans_txt)]
```

📁 [examples/django](examples/django)
</details>

<details>
<summary><b>Flask</b></summary>

```python
from datetime import datetime, timezone
from flask import Flask, Response

app = Flask(__name__)
TEAM = [
    {"role": "Developer", "name": "Alex Doe", "website": "https://alex.example", "from": "Lisbon, Portugal"},
]
LAST_UPDATE = datetime.now(timezone.utc).strftime("%Y/%m/%d")


@app.get("/humans.txt")
def humans_txt():
    lines = ["/* TEAM */", ""]
    for p in TEAM:
        lines += [f"\t{p['role']}: {p['name']}", f"\tWebsite: {p['website']}", f"\tFrom: {p['from']}", ""]
    lines += ["/* SITE */", "", f"\tLast update: {LAST_UPDATE}", "\tLanguage: English", ""]
    return Response("\n".join(lines), mimetype="text/plain")  # Flask adds charset=utf-8
```

📁 [examples/flask](examples/flask)
</details>

<details>
<summary><b>Go</b> (net/http)</summary>

```go
type person struct{ Role, Name, Website, From string }

var team = []person{
	{"Developer", "Alex Doe", "https://alex.example", "Lisbon, Portugal"},
	{"Designer", "Sam Rivera", "https://sam.example", "Mexico City, Mexico"},
}

var lastUpdate = time.Now().UTC().Format("2006/01/02")

func humansTxt(w http.ResponseWriter, r *http.Request) {
	var b strings.Builder
	b.WriteString("/* TEAM */\n\n")
	for _, p := range team {
		fmt.Fprintf(&b, "\t%s: %s\n\tWebsite: %s\n\tFrom: %s\n\n", p.Role, p.Name, p.Website, p.From)
	}
	fmt.Fprintf(&b, "/* SITE */\n\n\tLast update: %s\n\tLanguage: English\n", lastUpdate)

	w.Header().Set("Content-Type", "text/plain; charset=utf-8")
	w.Write([]byte(b.String()))
}

// http.HandleFunc("/humans.txt", humansTxt)
```

📁 [examples/go](examples/go)
</details>

<details>
<summary><b>ASP.NET Core</b> (C#)</summary>

Static: `wwwroot/humans.txt` with `app.UseStaticFiles()`. Dynamic:

```csharp
var team = new[]
{
    (Role: "Developer", Name: "Alex Doe", Website: "https://alex.example", From: "Lisbon, Portugal"),
    (Role: "Designer", Name: "Sam Rivera", Website: "https://sam.example", From: "Mexico City, Mexico"),
};
var lastUpdate = DateTime.UtcNow.ToString("yyyy'/'MM'/'dd");

app.MapGet("/humans.txt", () =>
{
    var b = new StringBuilder("/* TEAM */\n\n");
    foreach (var p in team)
        b.Append($"\t{p.Role}: {p.Name}\n\tWebsite: {p.Website}\n\tFrom: {p.From}\n\n");
    b.Append($"/* SITE */\n\n\tLast update: {lastUpdate}\n\tLanguage: English\n");
    return Results.Text(b.ToString(), "text/plain; charset=utf-8");
});
```

📁 [examples/aspnet-core](examples/aspnet-core)
</details>

<details>
<summary><b>Spring Boot</b> (Java)</summary>

Static: `src/main/resources/static/humans.txt`. Dynamic:

```java
@RestController
public class HumansTxtController {

    record Person(String role, String name, String website, String from) {}

    private static final List<Person> TEAM = List.of(
        new Person("Developer", "Alex Doe", "https://alex.example", "Lisbon, Portugal"));

    private static final String LAST_UPDATE = LocalDate.now(ZoneOffset.UTC).format(DateTimeFormatter.ofPattern("yyyy/MM/dd"));

    @GetMapping(value = "/humans.txt", produces = "text/plain;charset=UTF-8")
    public String humansTxt() {
        StringBuilder b = new StringBuilder("/* TEAM */\n\n");
        for (Person p : TEAM) {
            b.append("\t").append(p.role()).append(": ").append(p.name()).append("\n")
             .append("\tWebsite: ").append(p.website()).append("\n")
             .append("\tFrom: ").append(p.from()).append("\n\n");
        }
        return b.append("/* SITE */\n\n\tLast update: ").append(LAST_UPDATE).append("\n").toString();
    }
}
```

📁 [examples/spring-boot](examples/spring-boot)
</details>

<details>
<summary><b>Cloudflare Workers</b> (in front of any site)</summary>

```js
const LAST_UPDATE = '2026/12/01';
const team = [
  { role: 'Developer', name: 'Alex Doe', website: 'https://alex.example', from: 'Lisbon, Portugal' },
];

export default {
  async fetch() {
    const body = [
      '/* TEAM */',
      '',
      ...team.flatMap((p) => [`\t${p.role}: ${p.name}`, `\tWebsite: ${p.website}`, `\tFrom: ${p.from}`, '']),
      '/* SITE */',
      '',
      `\tLast update: ${LAST_UPDATE}`,
      '',
    ].join('\n');
    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  },
};
```

Add a route like `example.com/humans.txt` to the Worker.

📁 [examples/cloudflare-workers](examples/cloudflare-workers)
</details>

### Servers and hosting

For a static file, the only thing to get right is **UTF-8**, so accented names don't turn into `JosÃ©`.

<details>
<summary><b>Nginx</b></summary>

```nginx
location = /humans.txt {
    default_type text/plain;
    charset utf-8;
    add_header Cache-Control "public, max-age=86400";
}
```

📁 [examples/nginx](examples/nginx)
</details>

<details>
<summary><b>Apache</b></summary>

In the root `.htaccess`, next to `humans.txt`:

```apache
<Files "humans.txt">
    ForceType text/plain
    AddDefaultCharset utf-8
</Files>
```

📁 [examples/apache](examples/apache)
</details>

<details>
<summary><b>Caddy</b></summary>

Caddy already serves `.txt` as `text/plain; charset=utf-8`. Just put the file in your site root:

```caddy
example.com {
    root * /var/www/example
    file_server
}
```

📁 [examples/caddy](examples/caddy)
</details>

<details>
<summary><b>IIS</b> (Windows Server)</summary>

In the site root `web.config`:

```xml
<configuration>
  <system.webServer>
    <staticContent>
      <remove fileExtension=".txt" />
      <mimeMap fileExtension=".txt" mimeType="text/plain; charset=utf-8" />
    </staticContent>
  </system.webServer>
</configuration>
```

📁 [examples/iis](examples/iis)
</details>

<details>
<summary><b>Netlify</b></summary>

Put `humans.txt` in your publish folder, and add `_headers`:

```
/humans.txt
  Content-Type: text/plain; charset=utf-8
```

📁 [examples/netlify](examples/netlify)
</details>

<details>
<summary><b>Vercel</b></summary>

Put the file at `public/humans.txt`, and add to `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/humans.txt",
      "headers": [{ "key": "Content-Type", "value": "text/plain; charset=utf-8" }]
    }
  ]
}
```

📁 [examples/vercel](examples/vercel)
</details>

**Your framework isn't here?** [Add it](CONTRIBUTING.md): one folder in `examples/` and one section in this README.

## 🔁 Build it from git history

Keep a `/* CONTRIBUTORS */` section in sync with everyone who has committed to your repository. [`humans-from-git.mjs`](examples/from-git/humans-from-git.mjs) is a small script (Node.js 18+, no dependencies) that:

- lists every commit author, most active first, and skips bots like Dependabot,
- **never writes email addresses**,
- sets `Last update` to the date of the latest commit,
- leaves the rest of your file exactly as you wrote it.

```sh
node humans-from-git.mjs public/humans.txt
# ✔ public/humans.txt: 12 contributors, last update 2026/12/01
```

Run it on every push with the ready-made [GitHub Action](examples/from-git/humans.yml).

## 🔍 Test it

```sh
curl -i https://example.com/humans.txt
```

| Look for | Good |
|---|---|
| Status | `HTTP/2 200` |
| Content type | `content-type: text/plain; charset=utf-8` |
| Body | Your file, with accented names shown correctly, not your home page's HTML |

Then view your page source and check for `<link rel="author" ... href="/humans.txt">` in the `<head>`.

## ❓ FAQ

<details>
<summary><b>Does humans.txt help SEO?</b></summary>

No. Search engines don't use it for ranking, and that's fine: it's for people. If you want to describe authors to search engines, use structured data like schema.org `author` on your pages.
</details>

<details>
<summary><b>Is humans.txt an official standard?</b></summary>

No. Unlike `robots.txt` (RFC 9309) and `security.txt` (RFC 9116), humans.txt is a community convention from [humanstxt.org](https://humanstxt.org). That's why the format is loose: any readable layout is fine.
</details>

<details>
<summary><b>Who should I list?</b></summary>

Anyone who helped and agreed to be listed: developers, designers, writers, translators, testers, accessibility experts, project managers, even the photographer. Large companies often list teams instead of individuals, like the [company sample](samples/company/humans.txt).
</details>

<details>
<summary><b>Won't listing emails bring spam?</b></summary>

It can. Write addresses as `name [at] example.com`, link to a contact page instead, or list a social profile only.
</details>

<details>
<summary><b>Where exactly does the file go?</b></summary>

At the root of the domain, next to `robots.txt`: `https://example.com/humans.txt`. Not in `/.well-known/`. Each domain or subdomain that you want to credit needs its own.
</details>

<details>
<summary><b>Can I use emoji, ASCII art or other languages?</b></summary>

Yes. Save the file as UTF-8 and serve it with `charset=utf-8`, and anything goes. See the [ASCII art sample](samples/ascii-art/humans.txt) and [Netflix's file](https://www.netflix.com/humans.txt).
</details>

<details>
<summary><b>How is this different from a team or about page?</b></summary>

An about page is for your customers and is designed and reviewed like the rest of the site. humans.txt is a quick, plain credits file that's easy to keep complete, can name everyone, and doesn't need design approval.
</details>

## 📚 References

| Resource | What it is |
|---|---|
| [humanstxt.org](https://humanstxt.org) | The original initiative: the idea and why it exists |
| [humanstxt.org quick start](https://humanstxt.org/Standard.html) | The suggested layout and the `<link rel="author">` tag |
| [humanstxt.org/humans.txt](https://humanstxt.org/humans.txt) | The initiative's own file, a good real-world example |
| [HTML spec: rel="author"](https://html.spec.whatwg.org/multipage/links.html#link-type-author) | The link type used to point to humans.txt |
| [MDN: rel attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel) | All link types, including `author` |
| [Google](https://www.google.com/humans.txt), [GOV.UK](https://www.gov.uk/humans.txt), [Netflix](https://www.netflix.com/humans.txt) | Real files in very different styles |

## 🤝 Contributing

New framework and server examples, better samples, translations and corrections are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

### Contributors

<a href="https://github.com/humnstxt/humans.txt/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=humnstxt/humans.txt" alt="Contributors" />
</a>

## 💖 Sponsors

This guide is free and always will be. It's part of the [AI Bots DB](https://aibotsdb.com) family, and sponsorships support all of its projects.

| | Who | You get |
|---|---|---|
| ☕ **Individuals** | Any amount, monthly or one-time | Our thanks, a sponsor badge on your GitHub profile, and your name in this README |
| 🚀 **Companies** | Agencies, studios and web teams | Your logo in this README and on [aibotsdb.com](https://aibotsdb.com), with a link to your website |
| 🏛️ **Founding sponsors** | The first companies to back the project | A large logo at the top of this README and the website, and a say in the roadmap |

**[Become a sponsor →](https://aibotsdb.com/sponsors)**

## 🧩 The family

Files every website should get right:

| File | Job | Project |
|---|---|---|
| `humans.txt` | **Credit** the people who built the site | **this repo** |
| `security.txt` | Let researchers **report** vulnerabilities | [security.txt](https://github.com/security-txt/security.txt) |
| `robots.txt` | Tell crawlers what they may **visit** | [robots-dot-txt](https://github.com/robots-dot-txt/robots.txt) |
| `llms.txt` | Tell AI assistants what to **read** | [llms-dot-txt](https://github.com/llms-dot-txt/llms-txt) |
| `site.webmanifest` | Make your site **installable** as an app | [webmanifest](https://github.com/web-manifest/webmanifest) |
| Bot user-agents | Recognize **every** kind of bot in your traffic | [user-agents.txt](https://github.com/user-agents-txt/user-agents.txt) |

## License

[MIT No Attribution](LICENSE): copy the samples and examples into your projects freely, no credit needed.
This is an independent guide to the humans.txt convention; it is not affiliated with humanstxt.org.
