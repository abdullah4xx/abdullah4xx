#!/usr/bin/env python3
"""Draw the contribution card for the profile README.

Reads the account's own contribution calendar through the GitHub GraphQL API and
writes an SVG in the palette of assets/header.svg: black plate, 16px corners, the
hand-drawn type stack, and the same yellow / blue / orange accents.

Usage: GH_TOKEN=... python3 scripts/streak_card.py assets/streak.svg

Exits non-zero instead of writing a card when the calendar comes back empty or
the query fails, so a token that cannot read contributions never leaves a card
of zeros behind.
"""

import json
import os
import sys
import urllib.error
import urllib.request

API = "https://api.github.com/graphql"
LOGIN = os.environ.get("GH_LOGIN", "abdullah4xx")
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

# Pulled from the GitHub avatar (a chalkboard): board #020202, chalk #efedf8,
# red #a12122, blue #376aa9, yellow #e6e876. The accents keep those hues and are
# lifted just enough to read as chalk on a black plate.
BLACK = "#050505"
WHITE = "#efedf8"
RED = "#e61415"
BLUE = "#3383e6"
YELLOW = "#e6e865"
GREY = "#8b8b95"
EMPTY = "#141416"
FONT = "'Comic Sans MS','Segoe Print',cursive"


def fetch():
    if not TOKEN:
        sys.exit("no GH_TOKEN / GITHUB_TOKEN in the environment")
    body = json.dumps({"query": QUERY, "variables": {"login": LOGIN}}).encode()
    req = urllib.request.Request(
        API,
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


def level(count):
    if count <= 0:
        return None
    if count <= 2:
        return 0.22
    if count <= 5:
        return 0.45
    if count <= 9:
        return 0.70
    return 1.0


def build(days, total):
    current, longest = streaks(days)
    weeks = [days[i:i + 7] for i in range(0, len(days), 7)]

    cell, gap = 10, 3
    grid_w = len(weeks) * (cell + gap) - gap
    grid_h = 7 * (cell + gap) - gap
    x0 = round((800 - grid_w) / 2)
    y0 = 104

    cells = []
    for w, week in enumerate(weeks):
        for d, (_, count) in enumerate(week):
            x = x0 + w * (cell + gap)
            y = y0 + d * (cell + gap)
            opacity = level(count)
            if opacity is None:
                cells.append(
                    '<rect x="%d" y="%d" width="%d" height="%d" rx="2" fill="%s"/>'
                    % (x, y, cell, cell, EMPTY)
                )
            else:
                cells.append(
                    '<rect x="%d" y="%d" width="%d" height="%d" rx="2" fill="%s" opacity="%s"/>'
                    % (x, y, cell, cell, YELLOW, opacity)
                )

    stats = [
        (200, current, RED, "current streak"),
        (400, longest, BLUE, "longest streak"),
        (600, total, YELLOW, "contributions"),
    ]
    stat_svg = []
    for x, value, colour, label in stats:
        stat_svg.append(
            '<text x="%d" y="236" font-size="34" fill="%s" text-anchor="middle">%d</text>'
            % (x, colour, value)
        )
        stat_svg.append(
            '<text x="%d" y="258" font-size="12" fill="%s" text-anchor="middle" '
            'letter-spacing="2.5">%s</text>' % (x, GREY, label.upper())
        )

    first, last = days[0][0], days[-1][0]
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300" width="800" height="300" font-family="{font}" role="img" aria-label="abdullah: {cur} day current streak, {long} day longest streak, {total} contributions">
<title>abdullah: {cur} day current streak, {long} day longest streak, {total} contributions</title>
<rect width="800" height="300" rx="16" fill="{black}"/>
<g>
<text x="400" y="58" font-size="40" fill="{white}" text-anchor="middle">abdullah</text>
<path d="M320 72 Q360 86 400 72 T480 72" fill="none" stroke="{yellow}" stroke-width="4" stroke-linecap="round"/>
</g>
<g>
{cells}
</g>
<g>
{stats}
<text x="400" y="284" font-size="11" fill="{grey}" text-anchor="middle" letter-spacing="1.5">the last 12 months · {first} → {last}</text>
</g>
</svg>
""".format(
        font=FONT,
        cur=current,
        long=longest,
        total=total,
        black=BLACK,
        white=WHITE,
        yellow=YELLOW,
        grey=GREY,
        cells="\n".join(cells),
        stats="\n".join(stat_svg),
        first=first,
        last=last,
    )


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else "assets/streak.svg"
    calendar = fetch()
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

    svg = build(days, total)
    with open(out, "w", encoding="utf-8") as f:
        f.write(svg)

    current, longest = streaks(days)
    print(
        "wrote %s: %d contributions, %d day current streak, %d day longest streak, %s to %s"
        % (out, total, current, longest, days[0][0], days[-1][0])
    )


if __name__ == "__main__":
    main()
