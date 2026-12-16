# TravelEase API & Supabase Configuration Guide

This guide explains how to obtain and configure credentials for every external service integrated into TravelEase.

> **Out-of-the-box live functionality:** Even before adding any API keys, **Live Weather (Open-Meteo)**, **Geocoding (Nominatim)**, **Interactive Maps (Leaflet + OpenStreetMap)**, and **Live Restaurant / Nearby Essential Discovery (OpenStreetMap Overpass)** work automatically with real live data.

---

## 1. Supabase (Authentication, Database & Profile Photo Storage)

**Required Environment Variables:**
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (optional server-only key; never sent to browser)

### Setup Steps:
1. Create a free project at [https://supabase.com](https://supabase.com).
2. Go to **Project Settings -> API** and copy:
   - **Project URL** -> `SUPABASE_URL`
   - **anon / public key** -> `SUPABASE_ANON_KEY`
3. Open **SQL Editor** in your Supabase Dashboard, paste the full contents of `supabase/schema.sql`, and click **Run**.
   - This creates `profiles`, `saved_destinations`, `itineraries`, `bookings`, `favorite_restaurants`, the `avatars` storage bucket, auto-profile creation trigger, and **Row Level Security (RLS)** policies.
4. Go to **Authentication -> URL Configuration**:
   - Set **Site URL** to `http://localhost:8080` (or your production domain).
   - Add `http://localhost:8080/**` to **Redirect URLs** (required for email verification and password recovery links).
5. *(Optional)* To enable **Google Login**:
   - Go to **Authentication -> Providers -> Google**, enable it, and paste your Google Cloud OAuth Client ID and Client Secret.

---

## 2. Amadeus for Developers (Real-Time Flight Offers Search)

**Required Environment Variables:**
- `AMADEUS_ENV=test` (or `production` after approval)
- `AMADEUS_CLIENT_ID`
- `AMADEUS_CLIENT_SECRET`

### Setup Steps:
1. Register at [https://developers.amadeus.com/](https://developers.amadeus.com/).
2. Open **My Self-Service Workspace -> Create New App**.
3. Copy **API Key** (`AMADEUS_CLIENT_ID`) and **API Secret** (`AMADEUS_CLIENT_SECRET`) into `.env`.
4. TravelEase's backend (`backend/services/amadeusService.js` and `server.ps1`) exchanges these server-side for short-lived OAuth2 bearer tokens against `test.api.amadeus.com` (or `api.amadeus.com`).

> **Note:** Amadeus Self-Service Test environment returns real GDS-formatted schedules and test pricing. Moving to live airline ticketing/PNR issuance (`Flight Create Orders`) requires Amadeus Production approval and airline ticketing accreditation.

---

## 3. Google Maps Platform & Google Places API

**Required Environment Variables:**
- `GOOGLE_PLACES_API_KEY` (Server-side only — enables Google Restaurant photos, ratings, review counts, phone numbers, opening hours, and Google Nearby Places)
- `GOOGLE_MAPS_BROWSER_KEY` *(Optional)* (HTTP-referrer-restricted key for rendering Google Maps JS tiles in the browser)

### Setup Steps:
1. Open [Google Cloud Console](https://console.cloud.google.com/) and create/select a project with billing enabled.
2. Enable **Places API**, **Geocoding API**, and **Maps JavaScript API**.
3. Create **two separate API keys** for best security:
   - **Server Key (`GOOGLE_PLACES_API_KEY`)**: Restrict by IP address (or keep server-only in `.env`) and restrict APIs to Places API + Geocoding API.
   - **Browser Key (`GOOGLE_MAPS_BROWSER_KEY`)**: Restrict by HTTP Referrer (`http://localhost:8080/*`, `https://yourdomain.com/*`) and restrict API to Maps JavaScript API.

---

## 4. Weather API (Open-Meteo + Optional OpenWeatherMap)

- **Default (No Key Needed):** Open-Meteo provides live temperature, humidity, wind speed, rain probability, and 7-day forecasts automatically.
- **Optional (`OPENWEATHER_API_KEY`):** Register at [https://openweathermap.org/api](https://openweathermap.org/api) and set `OPENWEATHER_API_KEY` in `.env` to use OpenWeatherMap as the primary weather provider.

---

## 5. Deploying Online

1. Push the repository to GitHub (`.env` is excluded by `.gitignore`).
2. Deploy to **Render**, **Railway**, **Fly.io**, or a VPS running Node.js (`npm start`).
3. Configure all `.env` variables in your hosting provider's Secrets / Environment Variables dashboard.
4. Update `APP_BASE_URL` and Supabase **Redirect URLs** to match your deployed HTTPS URL.
