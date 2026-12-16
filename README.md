# TravelEase — Complete Travel Planning & Booking Platform

TravelEase is a full-stack Indian & International travel discovery, flight search, restaurant finder, interactive maps & weather, custom itinerary builder, and Supabase-authenticated booking platform.

---

## Project Architecture

```text
my project/
├── index.html                  # Main responsive application shell
├── styles.css                  # Core TravelEase design system
├── app.js                      # Core tours, destinations, phrasebook & UI logic
├── server.ps1                  # Windows PowerShell Web + API Proxy Server (works without Node.js)
├── css/
│   └── upgrade.css             # Upgraded UI modules & mobile responsiveness
├── js/
│   ├── supabase-auth.js        # Supabase Auth (Email/Password, Google OAuth, Password Reset) + RLS sync
│   ├── dashboard.js            # Personal Travel Dashboard (Trips, Saved, Itineraries, Bookings, Dining, Profile)
│   ├── flights.js              # Real-Time Flight Search, Comparison & Partner Booking Handoff
│   ├── restaurants.js          # Real Restaurant Discovery (Veg, Non-Veg, Strict Jain, Vegan, Family, Budget)
│   ├── bookings.js             # Dedicated Booking Hub (Flights, Hotels, Tours, Activities, Experiences)
│   ├── maps-weather.js         # Interactive Maps (Google Maps / Leaflet + OSM) & Live Weather
│   └── planner-assistant-upgrade.js # Upgraded Itinerary Builder & Tourist Safety/Communication Guide
├── backend/
│   ├── server.js               # Node.js + Express production server
│   ├── routes/
│   │   └── api.js              # Secure REST API endpoints (/api/config, /api/flights/*, /api/restaurants/*, /api/places/*, /api/weather)
│   └── services/
│       ├── amadeusService.js   # Amadeus OAuth2 & Flight Offers Search v2 integration
│       ├── placesService.js    # Google Places API + OpenStreetMap Overpass/Nominatim live fallback
│       └── weatherService.js   # OpenWeatherMap + Open-Meteo live weather integration
├── supabase/
│   └── schema.sql              # PostgreSQL tables, triggers, Storage bucket & Row Level Security (RLS) policies
├── .env.example                # Environment variable template
├── .gitignore
├── package.json
├── API_CONFIGURATION_GUIDE.md  # Detailed setup guide for Supabase, Amadeus, Google Places/Maps & Weather
└── TESTING_REPORT.md           # Verification & test execution report
```

---

## Key Features Implemented

1. **Real-Time Flight Search & Booking**:
   - Origin/destination airport autocomplete, calendar departure/return dates, one-way/round-trip, passenger count, cabin class, and non-stop filter.
   - Displays airline, flight number, departure/arrival airports & times, flight duration, direct vs connecting segments, baggage rules, live availability, and side-by-side comparison.
   - Secure backend Amadeus OAuth2 integration (`AMADEUS_CLIENT_ID`, `AMADEUS_CLIENT_SECRET` never exposed in frontend JS).
   - Honest pre-redirect partner handoff (Google Flights / Skyscanner) without fake PNR confirmations.
2. **Real Restaurant Finder**:
   - Categories: Pure Vegetarian, Non-Vegetarian, Jain Food (strictly verified—never assumed from vegetarian status), Vegan, Family Restaurants, Budget Restaurants.
   - Filters for rating, distance (km), and price range.
   - Displays name, photograph (when available), address, distance, rating & review count, opening hours, phone, menu/website, and Google Maps directions button.
3. **Dedicated Booking Hub**:
   - Covers Flights, Hotels, Tour Packages, Travel Activities, and Local Experiences with travel dates, guest counts, booking conditions, cancellation policies, pre-redirect review modal, and Supabase booking record tracking.
4. **Supabase Authentication & Personal Dashboard**:
   - Registration (Full Name, Email, Password, Confirm Password, email verification), Login (Email/Password + Google OAuth + password visibility toggle), Forgot Password & Password Recovery flow, and User Profile management with avatar upload.
   - Strict Row Level Security (`auth.uid() = user_id`) across all user tables.
5. **Interactive Maps & Live Weather**:
   - Google Maps Platform (when `GOOGLE_MAPS_BROWSER_KEY` is configured) or interactive Leaflet + OpenStreetMap + live Overpass POI markers for tourist attractions, restaurants, hotels, hospitals, pharmacies, ATMs, and transit stations.
   - Live weather (temperature, condition, rain probability, humidity, wind speed, 5–7 day forecast, location, and update timestamp) powered out-of-the-box by Open-Meteo or OpenWeatherMap.
6. **Upgraded Custom Trip Planner**:
   - Departure/return calendar dates, add attractions/restaurants/hotels per day, reorder activities and days, view routes on the interactive map, and save/edit/delete itineraries in Supabase.
7. **Upgraded Tourist Assistant**:
   - Indian & international phrasebooks with Web Speech pronunciation and high-contrast "Show This to Someone" flashcards.
   - Verified official emergency contact numbers, local transport guidance, driving rules, safety tips, scam awareness, and cultural etiquette.

---

## Quick Start

### Option A: Run with Node.js + Express (Recommended for Production & Cross-Platform)

1. Copy `.env.example` to `.env` and add your API keys (see `API_CONFIGURATION_GUIDE.md`):
   ```bash
   cp .env.example .env
   ```
2. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```
3. Open `http://localhost:8080`.

### Option B: Run on Windows with PowerShell (`server.ps1` — Zero Dependencies)

1. Copy `.env.example` to `.env` and fill in your keys (optional: Live Weather and OpenStreetMap Places work immediately).
2. Run in PowerShell:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\server.ps1
   ```
3. Open `http://localhost:8080`.

---

## Security Practices

- All secret keys (`AMADEUS_CLIENT_SECRET`, `GOOGLE_PLACES_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `OPENWEATHER_API_KEY`) stay strictly in `.env` on the server.
- Static server blocks direct HTTP requests to `/.env`, `/backend/*`, `/supabase/*`, `/package.json`, and `/server.ps1`.
- Google Places photos are proxied via `/api/places/photo?ref=...` so the server API key is never leaked in `<img>` tags.
- Supabase database access enforces Row Level Security (`RLS`) on every private table.
