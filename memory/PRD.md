# PRD — Anuj & Anuja Wedding Invitation App

## Original Problem Statement
> I want to build an app, which will count the days remaining for my wedding, and The invitees are Anuj & Anuja and Family for the function, integrate it with Google maps, and add the location as Megh Malhar, Sayaji Hotel, Kolhapur

## User Choices (2026-02-09)
- **Wedding date/time**: 15 December 2026, 10:07 AM (IST)
- **Google Maps**: Provided key `AIzaSyAOVYRIgupAurZup5y1PRh8Ismb1A3lLao` — tested and rejected by Google (Geocoding API not enabled on project). Falling back to key-less iframe embed URL, which works instantly.
- **Features**: Live countdown, Event schedule, Add-to-Calendar, RSVP form
- **Design vibe**: Elegant & traditional Maharashtrian ("surprise me")
- **Imagery**: Placeholder Maharashtrian bride/groom (Unsplash)

## Architecture
- **Frontend**: React 19 (CRA/Craco) + Tailwind + Shadcn primitives + sonner for toasts
- **Backend**: FastAPI + Motor (async Mongo). Routes prefixed with `/api`
- **DB**: MongoDB, collection `rsvps`
- **Design system**: Marcellus (heading) + Pinyon Script (accent) + Montserrat (body). Palette: ivory `#FFFBF2`, maroon `#611116`, gold `#C5A059`, ink `#2C1E16`.

## User Personas
- **Bride & Groom (Anuj & Anuja)** – share the invite link, monitor RSVPs.
- **Guests (Family & Friends)** – view invitation, save the date to calendar, get directions, RSVP.

## Core Requirements (Static)
- Single-page elegant invitation
- Live countdown to 15 Dec 2026, 10:07 AM
- Event schedule (Haldi, Mehendi, Sangeet, Wedding, Reception)
- Google Maps embed for venue + "Get Directions" link
- RSVP form (name, email, guests, attending yes/no, message)
- Add-to-Calendar (.ics download)

## What's Been Implemented (2026-02-09)
- **Backend endpoints**: `GET /api/`, `POST/GET /api/rsvp`, `GET /api/rsvp/stats` (aggregates attending/declined/total_guests)
- **RSVP validation**: EmailStr, guests 1–15, attending literal 'yes'|'no'
- **Frontend sections**: Hero (couple names + date + venue + countdown + Save the Date CTA), Our Story, Event Schedule (vertical gold timeline), Venue (image + map iframe + address + directions), RSVP form, Footer with blessing
- **Countdown**: live seconds tick with subtle number reveal animation
- **Add to Calendar**: builds `.ics` blob client-side, triggers download, toasts confirmation
- **Design polish**: paper grain, gold ornament dividers with mandala SVG, letterpress-style bordered cards, custom selection color, script + serif typography mix
- **All tests passing**: 100% backend, 100% frontend (see /app/test_reports/iteration_1.json)

## Deferred / Backlog

### P1 — Sharing & Reach
- Shareable WhatsApp/Instagram invite card image (auto-generated)
- Password-protected admin page `/admin` to view RSVP list & export CSV
- Multi-language toggle (English + Marathi)

### P2 — Enhancements
- Photo gallery / couple's story timeline (pre-wedding shoot)
- Live music playlist / Spotify embed
- Travel & Accommodation section (nearby hotels, cab tips for Kolhapur)
- Countdown final-day "we've made it" state with confetti
- Email confirmation to guest on RSVP submit (Resend/SendGrid)
- Analytics on invitation opens

### Next Tasks
1. Ask user if they want a private admin RSVP dashboard
2. Add real photos when available
3. Enable Google Maps Geocoding API if precise pin is preferred over embed
