# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML/CSS/JS, one self-contained page with no build step, so it can be opened locally and compared side by side with the other skill tests.

## Users

Couples planning a honeymoon, anniversary or "just us" trip, mostly Filipino and Asian travelers aged 26–40 browsing on their phones in the evening, comparing a few small resorts before committing. They are deciding whether this place is special enough to justify a splurge, and then checking whether their dates are open and what it will cost.

## Product Purpose

Booking landing page for Tala Cove (fictional), a small cove resort on the fictional island of Isla Malinaw in the Philippines. It has to make a couple want to be there, and then let them pick dates, choose a villa and see a price without leaving the page. Success means a completed (mock) reservation request.

## Positioning

Only twelve villas in one private cove, reached by a 40-minute boat ride. No day-trippers, no crowds, and a sunset on the water from every villa. Small and remote is the point.

## Operating Context

Mobile-first evening browsing, often with a partner looking at the same screen. Visitors compare against big resort chains and booking aggregators.

## Capabilities and Constraints

- Front-end booking widget only: check-in/check-out dates, number of guests (1–2 adults), villa type, nightly price × nights, taxes, and a mock "request reservation" confirmation. No backend and no payments.
- Prices in PHP (₱). Villa types and rates are illustrative for this test.
- Test project: the resort and island are fictional.

## Brand Commitments

Name: Tala Cove ("tala" = star in Filipino). No existing visual identity.

## Evidence on Hand

No real photos, reviews, awards or press. Do not fabricate testimonials, ratings or awards. The guestbook section shows example quotes only while it has no real entries, and each one is visibly labelled "Example, not a real guest"; real entries go in js/config.js. Imagery must be licensed stock photos or drawn/illustrated.

## Product Principles

1. The cove sells itself: let the place lead and keep the chrome quiet.
2. Price and availability are never hidden; couples hate surprises at checkout.
3. Twelve villas is a feature: scarcity and privacy, never "luxury" clichés.

## Accessibility & Inclusion

WCAG 2.1 AA: keyboard-usable date and guest controls, sufficient contrast over imagery, and reduced-motion respected.
