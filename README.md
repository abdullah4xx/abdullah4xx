<p align="right"><a href="README_AR.md"><img src="https://img.shields.io/badge/العربية-Arabic-blue" alt="Arabic"></a></p>

<p align="center"><img src="assets/header.svg" width="100%" alt="abdullah: I build apps and tools"></p>

<p align="center"><b>عبدالله</b></p>

I'm Abdullah. Egyptian, eighteen. Agentic Coding and full-stack: I build with agents, the tooling that lets them act on a real machine, and the services behind what I ship. Android apps are the part that belongs on a phone.

Most of what I make starts as something I wanted to use myself: an agent that can actually drive a desktop, a task list that doesn't nag, a counter that sits quietly on the home screen. Small, sharp tools that open fast, work offline, and never ask you to sign up for anything. Computer science is where I'm heading.

<p align="center"><img src="assets/rule.svg" width="100%" alt=""></p>

## What I'm building

### computer-use-mcp · a desktop an agent can actually drive

A local MCP server that gives an agent full control of a Hyprland/Wayland desktop: 102 tools for input, screens, windows and workspaces, clipboard, media, files, captures and recordings, with a rotating audit log of everything it did. The mouse paths and the typing look human instead of teleporting, and grouped tools plus operator sequences cut the round trips without loosening what gets audited.

[Repo](https://github.com/abdullah4xx/computer-use-mcp)

### GlassTodo · a quiet task list, and the stack behind it

The app is Kotlin and Jetpack Compose: one list, a home-screen widget, no account anywhere. A task goes in on one line at the top of today, it can repeat, carry a time, last a whole day or span to a last day you pick, it reminds you once instead of nagging, and finishing something dissolves the card into dust.

Behind it is a Cloudflare Worker with a D1 database serving the same tasks as an API and a web app, with tombstone deletes so a delete travels between devices. The releases run themselves: a tag builds, signs and publishes the APK, and a second workflow boots an emulator, takes the screenshots in the repo and records a clip, so the pictures can't drift from the app. The app then updates itself from its own releases, checking the signature against the installed one before it hands anything to the installer.

[Repo](https://github.com/abdullah4xx/GlassTodo) · [Latest release](https://github.com/abdullah4xx/GlassTodo/releases/latest) · [Page](https://abdullah4xx.github.io/GlassTodo/)

### Wird · a tasbih counter for the home screen

Five dhikr and your own, one tap per count, straight from the widget. Every tap is written down with the moment it happened, and the counts are read back out of that log, so the widget and the app can both count and neither loses the other's work. The app screen is where I test the glass: the counter on a real surface over a launcher at true size, so it has a wallpaper behind it instead of a flat grey box.

[Repo](https://github.com/abdullah4xx/Wird)

### glass-ui · an index of Android glass libraries

Eight liquid-glass and blur libraries, forked under my account and compared in one table: what each one actually is, the API level where it stops being full quality, latest release, stars, last commit. I didn't write them. I forked them, built with them, and wrote down where they differ, because that list didn't exist when I needed it.

[Repo](https://github.com/abdullah4xx/glass-ui)

<p align="center"><img src="assets/rule.svg" width="100%" alt=""></p>

## Toolbox

<p align="center"><img src="assets/orbit.svg" width="100%" alt="Kotlin, Python, TypeScript, JavaScript, Java, Dart, Linux"></p>

Kotlin and Compose for Android. TypeScript and JavaScript for agent tooling, MCP servers and anything that has to run in a browser. Python for the small things and whatever needs automating. Java and Dart when a project asks for them. Linux is where the work happens.

## How I work

<p align="center"><img src="assets/loop.svg" width="100%" alt="Idea, code, bug, fix, ship"></p>

I ship it, then use it until it annoys me, then fix that. It is why GlassTodo is on 1.7.0 instead of a rewrite.

## Continuity

<p align="center"><img src="assets/streak.svg" width="100%" alt="Contribution card: my name, current streak, longest streak and the last twelve months, with the snake running through the grid"></p>

Not a screenshot. A workflow in this repo reads my contribution calendar every night and redraws this card, snake and all, in the same palette as the rest of the page.

<p align="center"><img src="assets/rule.svg" width="100%" alt=""></p>

<p align="center">
<a href="https://instagram.com/abdullah_4_s">Instagram</a> ·
<a href="https://reddit.com/user/abdullah4xx">Reddit</a> ·
<a href="mailto:abdullah684u@gmail.com">Email</a> ·
<a href="https://facebook.com/abdullah4sx">Facebook</a> ·
<a href="https://pinterest.com/abdullah4xx">Pinterest</a> ·
<a href="https://mastodon.social/@abdullah684u">Mastodon</a>
</p>
