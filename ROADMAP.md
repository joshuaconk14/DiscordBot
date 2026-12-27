# Discord Bot Roadmap

Each step adds one new idea. Finish a step and make sure it works before starting the next, so when something breaks you know where to look. Tick the box when it's done.

**Why the dashboard comes first:** I'm doing a Svelte frontend rewrite at work, so I'm learning frontend first. I build the bot's web dashboard using fake data, then build the real bot, then connect the two. Frontend teams often work this way: they build screens against fake ("mock") data while the backend is still being made.

## The plan at a glance

```
 Part 1: Dashboard (frontend/)       Part 2: Bot (backend/)        Part 3: Connect them
┌─────────────────────────┐        ┌──────────────────────┐      ┌──────────────────────────┐
│ web page shows          │        │ bot runs, answers    │      │ bot serves real data     │
│ FAKE data from a        │        │ slash commands,      │      │ over HTTP; dashboard     │
│ JS array / JSON file    │        │ saves data           │      │ fetches it instead of    │
│                         │        │                      │      │ the fake data            │
└─────────────────────────┘        └──────────────────────┘      └──────────────────────────┘
```

The thing that ties all three together is the **data shape**: what each piece of data looks like (its field names and types). I decide it in step D0, the fake data follows it, and later the real bot sends data in the same shape. If I ever have to change it, I change it on both sides.

---

## Part 1: Dashboard with fake data (`frontend/`)

Plain HTML, CSS and JavaScript first, with no framework. Then the same thing in Svelte.

- [x] **D0. Plan on paper.** Pick one or two things the dashboard shows (for example: bot online/offline, how often each command was used, the todo list). Write the data shape for each, with field names and an example value. Sketch the page.
  *Learn:* planning before coding, data shapes, the "contract" between frontend and backend.

- [x] **D1. A static page.** HTML and CSS only, with one example item typed straight into the HTML. No JavaScript yet.
  *Learn:* semantic HTML, the box model, flexbox and grid layout.

- [x] **D2. Render from a JS array.** Move the fake data into an array in `script.js` and build the page's elements from it.
  *Learn:* selecting and creating DOM elements, looping over data, `textContent` vs `innerHTML` (and why `innerHTML` with user data is risky).

- [ ] **D3. Make it interactive.** For example: add, remove or check off a todo, or filter the command list. Change the data first, then redraw the page from the data.
  *Learn:* events, event delegation, state, keeping the screen in sync with the data.

- [ ] **D4. Load the fake data with** `fetch`**.** Move it into a `.json` file and load it. Show a "Loading…" message while waiting and an error message if it fails.
  *Learn:* `fetch`, promises, async/await, loading and error states, why `fetch` doesn't work when I open the HTML file directly (I need a small local server).

- [ ] **D5. Remember changes after a refresh** with `localStorage`.
  *Learn:* browser storage, `JSON.stringify` and `JSON.parse`, why this is only per-browser and not a real database.

- [ ] **D6. Rebuild it in Svelte.** First do the official tutorial (Svelte 5, which uses runes like `$state` and `$derived`), then rebuild the dashboard as Svelte components.
  *Learn:* components, props, `$state`, `$derived`, `{#each}` blocks, and which hand-written DOM code the framework replaces.

- [ ] **D7. Move to SvelteKit.** Give each section its own page (like `/todos` and `/commands`), and return the fake data from a `load` function.
  *Learn:* routing, layouts, `load` functions, code that runs on the server vs in the browser.

---

## Part 2: The bot (`backend/`)

### How a bot works

The bot is a program running on my computer. It isn't "inside" Discord.

```
 My computer                           Discord's servers
┌──────────────┐  1. long-lived      ┌──────────────────┐
│  bot         │◄────connection─────►│  Gateway         │  "someone used /ping"
│  program     │   (WebSocket)       │                  │   pushed to the bot
│              │                     │                  │
│              │──2. HTTP request───►│  REST API        │  "reply with 'pong'"
└──────────────┘                     └──────────────────┘
```

1. The bot logs in with its token and keeps a connection open. Discord pushes events down it.
2. When the bot wants to do something, like send a message, it makes a normal HTTP request.

The library (discord.js) handles that plumbing. I write the "when X happens, do Y" part.

### Steps

- [ ] **0. Setup.** Create an application and bot in the Discord Developer Portal, copy the token into `.env`, add `.env` to `.gitignore`, make a private test server, and invite the bot to it.
  *Learn:* what a token is, why it's a secret, invite links and permissions.

- [ ] **1. Get the bot online.** It shows as "online" in the test server and does nothing else.
  *Learn:* installing a library, logging in, the Gateway connection, the "ready" event.

- [ ] **2.** `/ping` **→ "pong".**
  *Learn:* registering slash commands (a separate step from handling them), listening for an interaction event, replying.

- [ ] **3. A command with input, like** `/echo text:hello`**.**
  *Learn:* command options, reading what the user typed, validating input.

- [ ] **4. A command that uses the user's info, like** `/hello` **→ "Hi, !"**
  *Learn:* the interaction object, reading docs to find which properties exist.

- [ ] **5. Keep data in memory, like** `/todo add` **and** `/todo list`**.** Use the same data shape as the dashboard.
  *Learn:* subcommands, why data disappears when the bot restarts.

- [ ] **6. Save that data so it survives a restart.** First to a JSON file, later to a real database (SQLite is a good first one).
  *Learn:* reading and writing files, async file operations, then basic database queries.

- [ ] **7. Call an outside API**, like a weather or joke API, and reply with the result.
  *Learn:* calling APIs from the backend, handling slow or failed requests, deferring a reply when it takes more than about 3 seconds.

---

## Part 3: Connect them

- [ ] **C1. The bot serves its data over HTTP.** Add a small API endpoint to the bot (like `GET /api/todos`) that returns the data in the shape from D0.
  *Learn:* HTTP methods, status codes, headers, sending JSON responses.

- [ ] **C2. The dashboard uses the real data.** Point the dashboard at the bot's API instead of the fake data. Handle the bot being offline.
  *Learn:* CORS and why it exists, keeping the API URL in an environment variable, handling a backend that's down.

- [ ] **C3 (later). Log in with Discord.** Let people sign in with their Discord account so the dashboard knows who they are.
  *Learn:* OAuth2, sessions, why the backend must check permissions and never trust the browser.

---

## Things that trip beginners up

**Frontend**

- `fetch` **fails when I double-click the HTML file.** Browsers block it on `file://` pages. Run a small local server instead.
- **Changing the data but not the page.** In plain JS, the page doesn't update by itself. I have to redraw it. (Svelte does this for me, which is the main thing it's for.)
- **Putting user text into** `innerHTML`**.** That lets someone inject their own HTML or scripts. Use `textContent` for text.
- **Old Svelte tutorials.** Svelte 5 uses runes (`$state`, `$props`). Posts using `export let` and `$:` are Svelte 4.

**Bot**

- **Developer Portal setup.** It's all clicking, no code, but there are a lot of screens.
- **Intents.** I have to tell Discord which events I want. Reading normal message text is a "privileged" intent I'd turn on by hand. Slash commands avoid that, which is one reason to start with them.
- **Commands not showing up.** Discord has to be told the commands exist (registered) before they appear.
- **Leaking the token.** If it gets pushed to GitHub, bots find it within minutes. Keep it in `.env` and reset it in the Developer Portal if it ever leaks.
- **The bot is offline when my program stops.** That's normal. Hosting it somewhere else can wait.

## Where to read

- **MDN** (developer.mozilla.org): HTML, CSS, the DOM, `fetch`, and JavaScript in general. The "Learn web development" section is a good path.
- **Svelte tutorial** (svelte.dev/tutorial): interactive, covers both Svelte and SvelteKit.
- **SvelteKit docs** (svelte.dev/docs/kit): routing and `load` functions.
- **discord.js Guide** (discordjs.guide): start with "Installations & preparations" and "Creating your app".
- **Discord Developer docs**: the "Getting Started" pages explain applications and bots.

## Adding features after Part 3

D0–D7 only happen once. After that, every new feature goes into the SvelteKit dashboard and bot I already have, using the same short loop:

1. **Plan:** write the data shape on paper.
2. **UI:** build the page in SvelteKit with fake data.
3. **Bot:** add the command(s) and save the data.
4. **Connect:** swap the fake data for the bot's real API.

## Ideas after Part 3

Pick whichever sounds fun:

- A job application tracker: `/job add`, `/job status`, and a dashboard page with a status for each job (saved → applied → interview → offer/rejected), later shown as a kanban board
- Pulling new job listings from a public job API (like Greenhouse, Lever, Adzuna or Remotive) every few hours, skipping ones already seen and posting new matches in a channel. Use an API, not scraping: many job sites ban scraping, and it breaks whenever a site changes its HTML.
- A reminder command (`/remind 10m stretch`), which teaches timers and what happens to them on restart
- A small game like trivia or rock-paper-scissors, using buttons
- Logging errors to a channel (and showing them on the dashboard) so I know when the bot breaks
- Hosting the bot and dashboard so they stay online when my computer is off
