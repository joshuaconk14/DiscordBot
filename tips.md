# Tips: Building Projects Without AI

You probably understand more than you can type right now. Reading code and writing it from a blank file are different skills, and that's normal. Here's how to close that gap.

## 1. Start smaller than feels right
Your first project by hand should feel almost too easy. The goal isn't to build something impressive. It's to get used to working from an empty file. Go in this order:

1. **Counter app:** a number with +, −, and reset buttons. (1–2 hours)
2. **Tip calculator:** inputs, math, showing a result, handling bad input.
3. **Typing speed test:** your first real project.
4. **Then add a backend:** save high scores to a small Node or Express API.
5. **Then the chat app.**

Number 1 might sound silly, but writing `document.querySelector`, `addEventListener` and `textContent` from memory is exactly the skill you're building.

**Current project: a Discord bot dashboard, then the bot.** The same idea applies. Start with a plain page showing fake data, make it interactive, then rebuild it in Svelte. After that, build the bot one step at a time and connect the two. See `ROADMAP.md`.

## 2. Use plain HTML, CSS and JavaScript first
No frameworks and no build tools at first. One `index.html`, one `style.css`, one `script.js`, opened in the browser. Frameworks hide the DOM and rendering, which are the things you want to understand. Svelte will make much more sense once you've felt the pain it solves, so build the plain version before the Svelte one.

## 3. Turn off AI autocomplete
This one matters most. Copilot, Cursor Tab or any inline suggestions will quietly do the thinking for you. Turn them off for this project folder. You'll feel slow at first, and that slowness is where the learning happens.

## 4. Use docs instead of AI for "how do I…"
When you get stuck, go in this order:
1. **Think and try something** (even if it's wrong)
2. **The docs.** MDN (developer.mozilla.org) for HTML, CSS, the DOM and JavaScript itself; the Svelte tutorial and docs (svelte.dev) for Svelte and SvelteKit; the discord.js Guide (discordjs.guide) and docs for anything bot-related; and the Node.js docs for files, modules and npm.
3. **Read the error message** in the terminal (or the browser console for web projects). It usually tells you exactly what's wrong, and the stack trace tells you which line.
4. **Search the web**
5. **Ask AI**, which should give you a hint, not the answer (see `AGENTS.md`)

**The 20-minute rule:** struggle for 20 minutes before asking for help. Less than that and you skip the learning. Much more and you just get frustrated.

## 5. Plan on paper before coding
Before writing anything, answer three questions:
- What does the user see? (For the dashboard: what's on the page and what can they click? For the bot: what command do they type, and what does the bot reply?)
- What data do I need to keep track of?
- What happens when they click, type, or run a command?

With AI, this planning was done for you. Doing it yourself is most of the problem solving you want to learn.

## 6. Work in tiny steps and check each one
Write 3–5 lines, save, refresh (or restart the bot), check it works, then move on. Use `console.log` constantly. The beginner mistake is writing 100 lines and then not knowing which part broke.

## 7. Keep a learning log
Keep a simple `LEARNINGS.md` where you write down each thing you had to look up and what you learned. After a few weeks you'll be surprised how much you've picked up, and you'll stop needing to look up the same things.

## What to expect
- **Week 1:** frustrating. You'll forget basic syntax you've seen 1,000 times. That's fine.
- **Weeks 2–3:** things start sticking. You'll type `addEventListener` without thinking.
- **After a month:** you'll be better with AI too, because you'll spot when it's wrong.

Your two years with AI aren't wasted. You know what good code looks like and how the pieces fit together. Now you're training your hands to keep up with your head.

---

# Project Ideas (more interesting than a todo app)

## Mostly frontend (good for DOM, rendering, browser skills)
- **Typing speed test.** Show a passage, highlight each character as right or wrong while the user types, and show words per minute live. *You learn:* keyboard events, updating the DOM fast, timers, and why redrawing too much makes a page lag.
- **Pixel art editor.** A grid where you click and drag to paint, with a color picker and an "export as PNG" button. *You learn:* event delegation (one listener for thousands of cells), mouse events, the `<canvas>` element, and grid layout.
- **Kanban board, like a small Trello.** Cards you can drag between columns. *You learn:* drag-and-drop events, keeping your data and what's on screen in sync, and saving to `localStorage`.
- **Music player or drum machine.** Play sounds on keypress and build a simple beat sequencer. *You learn:* the Web Audio API, timing, and the event loop in practice (why `setInterval` drifts).

## Full stack (frontend + backend)
- **Real-time chat app.** Rooms, usernames, and "X is typing…". *You learn:* WebSockets vs HTTP, how a server keeps connections open, and broadcasting messages.
- **URL shortener with analytics.** Turn a long URL into `yoursite/abc123` and count clicks, browsers and referrers. *You learn:* HTTP redirects (301 vs 302), database design, generating unique IDs, and reading request headers.
- **Habit tracker with a GitHub-style heatmap.** Log daily habits and see a year of colored squares. *You learn:* user accounts and login (sessions or JWT), storing dates and time zones, and turning data into visuals.
- **Multiplayer game** (tic-tac-toe, Connect 4, or a drawing-and-guessing game). *You learn:* WebSockets, keeping game state on the server so players can't cheat, and why you never trust the client.
- **Personal finance dashboard.** Upload a CSV of bank transactions, sort them into categories, and draw charts. *You learn:* file uploads, parsing data, database queries that add things up, and building charts.

## Deeper "how does it work" projects
- **Build your own mini React.** About 200 lines of JavaScript that turn objects into DOM nodes and update only what changed. *You learn:* the virtual DOM, diffing, and why frameworks exist.
- **Build an HTTP server from raw sockets in Node.js, without Express.** Parse requests by hand. *You learn:* what HTTP actually is under all the libraries.
