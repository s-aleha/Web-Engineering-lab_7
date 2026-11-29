# Lab 07 - Next.js (Server Components, Routing, Server Actions)

Folder layout (same as the lab: `web/` sits next to `public/`):

```
public/styles.css        <- Lab 5 stylesheet slot (use yours if you have one)
web/                     <- the finished Next.js app
AI-USAGE-entry.md        <- paste into your AI-USAGE.md
push-lab07.ps1 / .sh     <- copies everything into your repo and pushes
```

## Run it
```
cd web
npm install
npm run dev          # http://localhost:3000
```

## Task checks (what you will see)
1. Home: Ctrl+U shows `<h1>Hello, World!</h1>`.
2. Menu links change the URL, header/footer stay fixed.
3. /office-hours: table rows (Tuesday, Thursday) are in page source, and still visible with JavaScript disabled.
4. `SlotButton.tsx` is the Client Component: Select <-> Cancel on click. Deliberate error: add `import { useState } from "react"` and `const [n] = useState(0);` in `app/office-hours/page.tsx` - Next.js says you need `"use client"` because useState only works in Client Components. Delete both lines again.
5. /feedback: send a message -> `web/data/feedback.json` is created (it is git-ignored).
6. Production test:
   ```
   npm run build
   npm start
   ```
   Route list shows `/`, `/office-hours`, `/feedback` as `○ (Static)`.
   To SEE the problem: temporarily comment out `revalidatePath("/feedback")` in `app/feedback/actions.ts`, build, start, send a message, reload - list stays empty. Put the line back, build + start again - the message shows immediately.

## Viva answers (short)
- **Server Component**: default, runs on server, sends finished HTML, can read files/DB. **Client Component**: `"use client"`, runs in browser, needed for clicks and useState.
- **Server Action**: a `"use server"` function a form calls with `action={...}`; no fetch, no API route.
- **revalidatePath**: tells Next.js the prepared page is stale so it rebuilds it after saving.
- **Why only the button is a Client Component**: smaller JavaScript to the browser; the table stays server-rendered.
