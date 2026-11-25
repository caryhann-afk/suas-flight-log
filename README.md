# sUAS Flight Log

A self-contained small-UAS (drone) flight logging web app. It runs entirely in
your browser — no server, no sign-in, no backend. Open the page and start
logging. Built for a single pilot tracking flight hours (CAP-ready), with
PDF summaries and a CAP UAV Logbook export.

**Live app:** https://caryhann-afk.github.io/suas-flight-log/

## How your data is stored

All flights and settings are saved in **this browser** using `localStorage`.

- **Private by default.** Nothing is uploaded anywhere. Each person who opens
  the link keeps their own separate logbook.
- **Per-browser.** Your log does not sync across devices or browsers. The log
  on your laptop is separate from the log on your phone.
- **Persistent, but not permanent.** It survives refreshes and browser
  restarts. It is erased if you clear the site's data / "cookies and site
  data" for this domain, or use a private/incognito window.
- **Back it up.** Because the data lives only in the browser, export a **CAP
  Logbook (.xlsx)** periodically if you want an off-device copy.

## Features

- **Stat cards** — today, real flight time, sim time, total, last 30 / 90 / 365
  days, total flights, last flight.
- **CSV import** — drop a flight-export CSV, map the columns (auto-guessed),
  tag the batch as a site (Dock / Handheld / FPV) and optionally as simulator
  time. Duplicate flights are detected automatically on import.
- **Manual entry** — pick an aircraft type (or add a new one), optional tail/ID,
  duration, site, and sim flag.
- **In-table editing** — change a flight's site or toggle its sim flag inline.
- **Totals** — by day (with running total) and by site (real / sim / total).
- **PDF exports** — General Summary and CAP Summary, each with a credential
  block, totals, recent-activity and hours-by-aircraft tables, and a
  hand-drawn signature captured at the moment you generate it.
- **CAP UAV Logbook (.xlsx)** — matches the CAP template; simulator time lands
  in the SIM columns, real flight time in the FLT columns.
- **CAP toggle** — hide all CAP-specific features (CAP Summary, CAP Logbook,
  CAP ID field) if you just want a plain Part 107 log.
- **Remove Duplicates** — manual sweep button, in addition to the automatic
  check on import.

## Simulator time

Simulator time is tracked separately and only applies to **Dock** and **FPV**
sites (Handheld can't be sim). "Flight Time (Real)" excludes sim; "Total (Incl.
Sim)" includes it; "Sim Time" is sim alone. The CAP Logbook splits them into
the FLT and SIM columns accordingly.

## Running it

It's a single `index.html` — there is no build step.

- **Hosted:** use the live link above (GitHub Pages).
- **Locally:** download `index.html` and open it in any modern browser, or
  serve the folder with any static server, e.g. `python3 -m http.server`.

## Dependencies

Loaded from CDN (`cdnjs.cloudflare.com`, Google Fonts) at runtime:

- [jsPDF](https://github.com/parallax/jsPDF) + jsPDF-AutoTable — PDF generation
- [SheetJS](https://sheetjs.com/) — CAP Logbook `.xlsx` export

If a network/endpoint security filter blocks `cdnjs.cloudflare.com`, the export
buttons disable themselves and say so; logging and import still work. To use
exports on a locked-down network, allow `cdnjs.cloudflare.com`, or vendor those
libraries into the repo and reference them locally.

## Privacy

No analytics, no tracking, no network calls except loading the libraries above.
Your flight data never leaves your device.
