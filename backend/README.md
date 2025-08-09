# URL Shortener Backend

This is a Node.js Express backend for the URL Shortener app, using MongoDB for data storage.

## Features
- Create short URLs
- Redirect to original URLs
- Track analytics (clicks, referrers, IP)
- Admin authentication and dashboard endpoints

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env` (see provided example).
3. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `POST /api/url` (auth required): Create a short URL
- `GET /api/url/:shortId`: Redirect to original URL and track analytics
- `POST /api/auth/register`: Register admin
- `POST /api/auth/login`: Login admin
- `GET /api/analytics` (admin only): Get analytics for all URLs
- `GET /api/analytics/:shortId` (admin only): Get analytics for a specific URL

## Integration
Connect this backend to your React frontend for full URL shortening and analytics functionality.
