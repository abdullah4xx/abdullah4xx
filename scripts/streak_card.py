#!/usr/bin/env python3
"""Draw the contribution card for the profile README.

One card: the account's contribution grid, the snake that runs through it, his
name, and the three numbers. The grid and the snake are the SVG that
.github/workflows/snake.yml already publishes on the `output` branch; this script
recolours it to the palette taken from the avatar and puts it inside the plate.
If that SVG cannot be read, the card falls back to drawing the grid itself, so a
bad fetch never leaves a broken image on the profile.

The palette comes from the avatar (a chalkboard): board #020202, chalk #efedf8,
red #a12122, blue #376aa9, yellow #e6e876. The accents below keep those hues and
are lifted just enough to read as chalk on a black plate.

Usage: GH_TOKEN=... python3 scripts/streak_card.py assets/streak.svg

Exits non-zero instead of writing a card when the calendar comes back empty or
the query fails, so a token that cannot read contributions never leaves a card
of zeros behind.
"""

import json
import os
import re
import sys
import urllib.error
import urllib.request

API = "https://api.github.com"
LOGIN = os.environ.get("GH_LOGIN", "abdullah4xx")
REPO = os.environ.get("GH_REPO", "abdullah4xx/abdullah4xx")
TOKEN = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")

QUERY = """
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}
"""

BLACK = "#050505"
WHITE = "#efedf8"
RED = "#e61415"
BLUE = "#3383e6"
YELLOW = "#e6e865"
GREY = "#8b8b95"
EMPTY = "#141416"

# Yellow chalk, four steps up from the board
LEVELS = ["#3b3719", "#6b6526", "#a29a35", "#e6e865"]

FONT = "'Comic Sans MS','Segoe Print',cursive"

CARD_W = 800
CARD_H = 330
GRID_S = 0.86          # scale of the snake grid inside the card
GRID_W = round(880 * GRID_S)
GRID_H = round(136 * GRID_S)
GRID_X = round((CARD_W - GRID_W) / 2)
GRID_Y = 86


def request(url, accept=None):
    headers = {
        "Authorization": "Bearer " + TOKEN,
        "User-Agent": "streak-card",
    }
    if accept:
        headers["Accept"] = accept
    return urllib.request.Request(url, headers=headers)


def fetch_calendar():
    if not TOKEN:
        sys.exit("no GH_TOKEN / GITHUB_TOKEN in the environment")
    body = json.dumps({"query": QUERY, "variables": {"login": LOGIN}}).encode()
    req = urllib.request.Request(
        API + "/graphql",
        data=body,
        headers={
            "Authorization": "Bearer " + TOKEN,
            "Content-Type": "application/json",
            "User-Agent": "streak-card",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            payload = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit("graphql http %s: %s" % (e.code, e.read().decode()[:400]))

    if payload.get("errors"):
        sys.exit("graphql errors: %s" % json.dumps(payload["errors"])[:400])
    user = (payload.get("data") or {}).get("user")
    if not user:
        sys.exit("no user %r in the response (does this token see the account?)" % LOGIN)
    return user["contributionsCollection"]["contributionCalendar"]


def fetch_snake():
    """The snake workflow's SVG from the output branch, or None."""
    urls = [
        (API + "/repos/%s/contents/snake.svg?ref=output" % REPO, "application/vnd.github.raw"),
        ("https://raw.githubusercontent.com/%s/output/snake.svg" % REPO, None),
    ]
    for url, accept in urls:
        try:
            with urllib.request.urlopen(request(url, accept), timeout=30) as r:
                text = r.read().decode("utf-8", "replace")
        except Exception as e:
            print("snake fetch failed (%s): %s" % (url.split("?")[0], e))
            continue
        if "<svg" in text and "</style>" in text:
            return text
        print("snake fetch returned something that is not the expected SVG")
    return None


def prepare_snake(svg):
    """Recolour it to the avatar palette and drop the progress bar under the grid."""
    start = svg.find("<style>")
    end = svg.find("</style>")
    inner = svg[start:end + len("</style>")] + svg[end + len("</style>"):]
    inner = re.sub(r"</svg>\s*$", "", inner)

    palette = {
        "--cb": "#ffffff12",
        "--cs": RED,
        "--ce": EMPTY,
        "--c0": EMPTY,
        "--c1": LEVELS[0],
        "--c2": LEVELS[1],
        "--c3": LEVELS[2],
        "--c4": LEVELS[3],
    }
    root = ":root{" + ";".join("%s:%s" % (k, v) for k, v in palette.items()) + "}"
    inner = re.sub(r":root\{[^}]*\}", root, inner, count=1)

    # the u* rects are snk's own progress bar below the grid; the card's numbers
    # sit there instead
    inner = re.sub(r'<rect class="u [^"]*"[^>]*/>', "", inner)
    return inner.strip()


def own_grid(days):
    """Fallback when the snake SVG is not available: draw the same grid myself."""
    cell, gap = 11, 3
    x0, y0 = GRID_X + 6, GRID_Y + 10
    out = []
    for w in range(0, len(days), 7):
        for d, (_, count) in enumerate(days[w:w + 7]):
            x = x0 + (w // 7) * (cell + gap)
            y = y0 + d * (cell + gap)
            fill = EMPTY if count <= 0 else LEVELS[min(3, level_index(count))]
            out.append(
                '<rect x="%d" y="%d" width="%d" height="%d" rx="2" fill="%s"/>'
                % (x, y, cell, cell, fill)
            )
    return "\n".join(out)


def level_index(count):
    if count <= 2:
        return 0
    if count <= 5:
        return 1
    if count <= 9:
        return 2
    return 3


def streaks(days):
    """days: [(iso date, count)] oldest first -> (current, longest)."""
    longest = run = 0
    for _, count in days:
        run = run + 1 if count > 0 else 0
        longest = max(longest, run)

    # A day only breaks a streak once it is over, so a quiet today is not a break.
    tail = days[:-1] if days and days[-1][1] == 0 else days
    current = 0
    for _, count in reversed(tail):
        if count <= 0:
            break
        current += 1
    return current, longest


def build(days, total, snake):
    current, longest = streaks(days)

    if snake:
        grid = (
            '<svg x="%d" y="%d" width="%d" height="%d" viewBox="-16 -20 880 136" '
            'preserveAspectRatio="xMidYMid meet">\n%s\n</svg>'
            % (GRID_X, GRID_Y, GRID_W, GRID_H, snake)
        )
    else:
        grid = own_grid(days)

    first, last = days[0][0], days[-1][0]
    label = "abdullah: %d day current streak, %d day longest streak, %d contributions" % (
        current, longest, total,
    )
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" font-family="{font}" role="img" aria-label="{label}">
<title>{label}</title>
<rect width="{w}" height="{h}" rx="16" fill="{black}"/>
<text x="400" y="56" font-size="38" fill="{white}" text-anchor="middle">abdullah</text>
<path d="M325 70 Q362 82 400 70 T475 70" fill="none" stroke="{yellow}" stroke-width="4" stroke-linecap="round"/>
{grid}
<text x="200" y="256" font-size="32" fill="{yellow}" text-anchor="middle">{current}</text>
<text x="200" y="277" font-size="11.5" fill="{grey}" text-anchor="middle" letter-spacing="2.5">CURRENT STREAK</text>
<text x="400" y="256" font-size="32" fill="{blue}" text-anchor="middle">{longest}</text>
<text x="400" y="277" font-size="11.5" fill="{grey}" text-anchor="middle" letter-spacing="2.5">LONGEST STREAK</text>
<text x="600" y="256" font-size="32" fill="{white}" text-anchor="middle">{total}</text>
<text x="600" y="277" font-size="11.5" fill="{grey}" text-anchor="middle" letter-spacing="2.5">CONTRIBUTIONS</text>
<text x="400" y="308" font-size="10.5" fill="{grey}" text-anchor="middle" letter-spacing="1.5">the last 12 months · {first} → {last}</text>
</svg>
""".format(
        w=CARD_W,
        h=CARD_H,
        font=FONT,
        label=label,
        black=BLACK,
        white=WHITE,
        yellow=YELLOW,
        blue=BLUE,
        grey=GREY,
        grid=grid,
        current=current,
        longest=longest,
        total=total,
        first=first,
        last=last,
    )


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else "assets/streak.svg"
    calendar = fetch_calendar()
    days = []
    for week in calendar["weeks"]:
        for day in week["contributionDays"]:
            days.append((day["date"], day["contributionCount"]))
    days.sort(key=lambda d: d[0])

    total = calendar["totalContributions"]
    if not days or total == 0:
        sys.exit(
            "the calendar came back empty for %s (%d days, %d contributions): "
            "this token cannot read contributions, so no card was written"
            % (LOGIN, len(days), total)
        )

    snake_svg = fetch_snake()
    snake = prepare_snake(snake_svg) if snake_svg else None

    with open(out, "w", encoding="utf-8") as f:
        f.write(build(days, total, snake))

    current, longest = streaks(days)
    print(
        "wrote %s: %d contributions, %d day current streak, %d day longest streak, "
        "%s to %s, snake=%s"
        % (out, total, current, longest, days[0][0], days[-1][0],
           "embedded" if snake else "not available, drew the grid instead")
    )


if __name__ == "__main__":
    main()
