# MyHandKit

Free online tools website (Tip Calculator, Age Calculator, Word Counter,
Password Generator, Percentage Calculator) built with Next.js and Tailwind CSS.

## Ad placements

This site already includes placeholder ad slots in the layout, ready for
Google AdSense once your account is approved:

- **Top banner** — shown above the content on every page (`app/layout.tsx`)
- **Bottom banner** — shown below the content on every page (`app/layout.tsx`)
- **Left & right sidebar ads** — shown on wide screens on every tool page
  (`components/ToolPageLayout.tsx`), automatically hidden on mobile so the
  tools stay usable
- **In-content ad** — shown between the tool and the article text on every
  tool page

All of these currently render as a simple dashed placeholder box that says
"Ad Space" (see `components/AdSlot.tsx`).

## How to switch on real AdSense ads

1. Get your AdSense **Publisher ID** (looks like `ca-pub-XXXXXXXXXXXXXXXX`)
   and create your ad units in the AdSense dashboard to get **ad slot IDs**.
2. Add the AdSense script once, in `app/layout.tsx`, inside the `<head>`
   (you can add a `<Script>` tag from `next/script` right after the opening
   `<html>` tag, pointing to
   `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX`).
3. In `components/AdSlot.tsx`, replace the placeholder `<div>` with your real
   AdSense `<ins className="adsbygoogle" ...></ins>` unit, using different
   `data-ad-slot` values for banner vs sidebar vs square variants.

Until then, keep the placeholders as they are — Google reviews the site
structure and content quality, not whether ads are already running.
