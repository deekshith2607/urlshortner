# URL Shortify

URL Shortify is a React dashboard for creating and managing personal short
links. Sign in to create links, copy and open them, inspect click counts, and
delete links. Short links redirect to their original URL and record a click.

## Run locally

1. Configure the backend environment in `Backend/.env` with:
   - `MONGO_URI`
   - `REDIS_URL`
   - `ACCESS_TOKEN_SECRET`
   - `REFRESH_TOKEN_SECRET`
2. Start MongoDB and Redis.
3. Start the API from the repository root:

   ```sh
   cd Backend
   npm install
   node server.js
   ```

4. Start the frontend in a second terminal:

   ```sh
   cd Frontend
   npm install
   npm run dev
   ```

The API listens on port `3000`; Vite serves the frontend on port `5173`.
