# X-Zone — Site ("REDLINE")

The front door for the X-Zone community. Not the platform — a landing +
manifesto that turns visitors into founding members and points them at
WhatsApp. Built to *show the work*: it's exhibit A for what the community is.

## Concept

Racing + builder craft. The site is the act of *entering the zone and
accelerating*. Black + racing-red + bone, film grain, a warp-speed hero, an
RPM scroll gauge, and a live "Field Reports" telemetry feed (the moat).

- **Type:** Anton (display) · Archivo (UI/body) · Space Mono (telemetry)
- **Stack:** Next.js 14 (App Router) · Tailwind · Framer Motion · Lenis
- **Performance:** heavy effects gate off on mobile + `prefers-reduced-motion`.

## Run it

```bash
./run.sh          # dev server, hot reload   -> http://localhost:3000
./run.sh build    # production build
./run.sh start    # serve the production build
```

(If your shell's `npm` misbehaves, `run.sh` sources nvm for you.)

## ⚙️ Before you share it — edit ONE file

`lib/config.js`:

```js
whatsappUrl: "https://chat.whatsapp.com/REPLACE_WITH_YOUR_INVITE_LINK", // ← your invite
foundingCap: 15,        // grid size
foundingClaimed: 7,     // bump as people join
```

Every "Enter the Zone" / "Join" button reads from this. Nothing else needs
touching to go live.

Field Reports sample cards live in `lib/fieldReports.js` (clearly labelled
"sample feed" in the UI — swap for real, anonymized ones over time).

## Deploy (Vercel, free)

1. Push this `site/` folder to a GitHub repo.
2. Import it on vercel.com → it auto-detects Next.js → Deploy.
3. Add a custom domain when you have one.

Always ship a real domain link in invites; a `localhost` link helps no one.

## Structure

```
app/         layout (fonts/meta) · page (assembly) · globals.css (design system)
components/  Hero · WarpCanvas · Manifesto · Pillars · FieldReports ·
             Origin · Code · Join · Nav · RPMGauge · BootIntro ·
             CrosshairCursor · SmoothScroll · Reveal · Footer
lib/         config.js (edit me) · fieldReports.js (sample data)
```
