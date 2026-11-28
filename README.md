# Chamillion website

The Chamillion marketing site: the landing page, Terms of Service and Privacy Policy. A small Next.js app with no
server of its own.

- `/` the landing page (`app/(landing)`)
- `/terms` and `/privacy` (`app/(terms)`, `app/(privacy)`)

Sign in and Get started open the app at https://app.chamillion.si. The contact form opens the message in WhatsApp, ready to send.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## How the pages are built

Each page group has its own root layout (`layout.tsx`) holding its fonts and all of its CSS, and a `content.tsx`
with the markup and the page's scripts (run in order after React has loaded, by `app/legacy-scripts.tsx`).

Files in `public/`: `orb.js` (the Super Intelligence orb), `icons.css` (animated icons; the code is
`app/shell/icons.ts`), `legal.js` (the contents list on Terms and Privacy), `chat-bg-light.webp` (the chat wallpaper in the mock-ups) and
the client logos.
