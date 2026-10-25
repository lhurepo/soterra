# Soterra: the 2-minute voiceover

One continuous voiceover. You read it, and the Remotion video plays under it. It runs about 2 minutes at a
steady pace of about 155 words a minute. Every paragraph is one breath of thought, so pause briefly between
paragraphs and the video can cut there.

**The position:** in a disaster, the fastest updates show up on social media, and the most trustworthy ones are
on official sites, when those sites are up. Soterra uses both. It filters for sources it can trust,
double-checks them, and calls you with only what's real, early enough to act on it.

The script covers the hook, the intro, what Soterra solves, the main features, how it's built, and the ending.
The table under it maps every paragraph to its part and to what the video should show.

---

## The flood

On the night of July 4th last year, a flood tore through Kerr County, Texas. More than a hundred people died,
many of them kids. And the federal alert system, the one built to wake people up, went unused. ProPublica
found at least fifteen federally declared disasters since 2016 where the alerts came late, or never came.

In a disaster, knowing sooner is what gets people out in time. When the alert doesn't come, people turn to
social media, because that's where news breaks first. Agencies post there before their websites update, and
sometimes the websites go down. But that's also where the rumors live.

So we built Soterra. A phone number for disasters: any phone, no app, no account. It watches official sites
and social media, keeps only what it can trust, and calls you when something changes.

Say an earthquake just hit the Palace of Fine Arts. You call. Nothing trustworthy
is out yet, so Soterra says so instead of guessing, and you ask for a callback.

Meanwhile, Soterra pulls in only what's worth reading, with precise queries across official sites, agency
accounts, and social media. It consolidates what it can trust, and the moment something real comes in, like an
update from SF Fire, it's ready to send.

A minute later, your phone rings. The Marina is under an evacuation order, and you're in the zone. It tells
you the nearest shelter, who said so, and when. By the time you're out the door, the update is in your texts.

Cartesia runs the call, and Convex stores everything and places the callbacks. Apify pulls in
pages and posts, and Claude keeps only the facts it can quote. Then our code double-checks: is the source
trusted, do sources agree, and can the answer show where it came from?

Warnings fail when nobody sends them. Soterra finds the real ones and sends them, while there's still time to
act.

| ¶ | Part | On screen |
| --- | --- | --- |
| 1 | Hook | Night, rain, a dark river; the stats appear one at a time ("100+ lives", "15 disasters since 2016"), with ProPublica credited |
| 2 | What it solves | A clock ticking beside an evacuation route; a social feed scrolling fast next to an official site with a loading spinner, then "This site can't be reached" |
| 3 | Intro | The Soterra logo; a plain flip phone next to a smartphone; the number +1 712 600 3362; two streams (sites and posts) going into one filter |
| 4 | Feature: honest "I don't know yet" | A "Simulated scenario" tag; a map pin on the Marina library; a call screen with captions of the exchange |
| 5 | Feature: aggregating and consolidating | Sites, agency accounts and social posts passing through precise queries into one filter, the untrusted ones fading out; an SF Fire post lighting up with a "Trusted source" badge |
| 6 | Feature: the callback | An incoming call from Soterra; the evacuation zone drawn on the map; a route from the library to the shelter pin; the text arriving |
| 7 | How it's built | Architecture: Apify (sites + posts) → Claude (quote check) → Convex → Cartesia; three checkmarks for "trusted source", "sources agree", "cited" |
| 8 | Ending | The line "…while there's still time to act." and the logo |

---

## Notes for the video and the read

- **Label it a simulation.** The earthquake, the 13 agency sites and all the posts (strangers and official
  accounts alike) are fictional demo data. A small "Simulated scenario" tag in the video keeps the voiceover
  natural, so you never have to say "mock".
- **What "trusted" means in Soterra** (so the video doesn't overclaim): posts from an allowlist of official
  accounts become sources, labeled "official social media". Every other post is an unverified signal. It is
  never spoken or used as an answer.
  Soterra does **not** decide that a stranger's post is true. A stranger's claim reaches a caller only after
  an official source says the same thing. When sources from independent agencies agree, the answer adds
  "Also reported by…", and when their figures conflict it says "Sources differ on the figures."
- **Sites going down:** an agency's own account keeps working as a source when its website is slow or down,
  and Soterra watches many agencies at once. There is no automatic failover beyond that, so the script says
  "sometimes the websites go down" and stops there.
- **Live social media:** the X pipeline runs on the demo feed. The live X scraper is built but not switched on
  (it's a paid scraper). The script says "watches social media", which is true for the demo.
- **Facts in the script:** from ProPublica (via EHN, 29 August 2025): at least 15 federally declared
  disasters since 2016 had late or missing alerts, and the Kerr County July 4 floods killed more than 100
  people, many of them children, while local leaders slept through it or used weaker systems.
- **Facts kept out:** five languages (only English and Spanish are built, and Spanish isn't tested on a real
  call), a responder console or web app (planned), and phone-line latency (not measured yet).
- **When you read it,** stress the turns: "knowing sooner is what gets people out in time", "that's where news
  breaks first", "and that counts", "your phone rings". Don't rush the stats; let each one land before the
  next.
