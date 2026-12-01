# Rotoré Landing Page Demo

A concept landing page for Rotoré ([@rotore.co](https://www.instagram.com/rotore.co/)), a private helicopter charter in Sri Lanka. Built by Renegade.

> This is a design concept. It isn't Rotoré's official website, takes no bookings and collects no data.

## What's in it

- A hero with a helicopter cabin window and a short GSAP scroll that zooms through the glass
- A booking bar that writes a ready-to-send Instagram DM
- Service cards, a top-down helicopter with a scroll-driven rotor, and a "how it works" section
- A real Sri Lanka map with all 25 district boundaries, true destination coordinates and animated routes from Colombo

## Run it

It's a static site, so no build step is needed.

```bash
npx serve .
```

Then open the address it prints. On Vercel, import the repo and keep the default settings (framework preset: **Other**).

## Project structure

```
index.html        The whole page: HTML, CSS and JavaScript
img/              Images (currently 3D renders that stand in for real photos)
tools/            Scripts that rebuild the map inside index.html
```

Libraries load from CDNs: GSAP 3.13 (ScrollTrigger, MotionPathPlugin) and the Inter font from Google Fonts.

## Editing the map

The map is generated, so edit `tools/template.html` rather than `index.html` for page changes, then rebuild:

```bash
cd tools
npm install
npm run build   # writes ../index.html
```

`map.mjs` projects the district boundaries from the Highcharts Map Collection with `d3-geo` and measures straight-line distances from Colombo. `assemble.py` inserts the map into the template.

## Swapping in real photos

Replace the files in `img/` with photos of the same names. Keep the hero view (`window.jpg`) portrait and the card images landscape.
