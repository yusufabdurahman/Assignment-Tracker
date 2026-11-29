# DueBoard: Assignment Tracker

A secure CRUD web app for INFR3120, built with Node.js, Express, MongoDB, Mongoose and EJS.

**Live site:** _add your Render link here_

## Features
- Public splash page and assignment directory
- Sign in with Google or GitHub (Passport, OAuth 2.0)
- Only signed-in users can create, update or delete, and only their own records
- Delete confirmation pop-up
- CSRF protection, HTTP-only cookies, sessions stored in MongoDB, server-side validation

## Styling references
- [Bootstrap 5.3.3](https://getbootstrap.com) (third-party, via jsDelivr), also referenced in `views/partials/header.ejs`
- `public/css/style.css` is custom CSS written for this project

## Structure
`config/` settings, database and Passport; `models/`; `controllers/`; `routes/`; `middleware/` access control and CSRF; `views/`; `public/`.

Secrets live only in `.env` (git-ignored). `config/` reads them and contains no passwords. The project plan is in `docs/Project_Plan.docx`.

## Run locally (Node 20+)
1. `npm install`
2. Copy `.env.example` to `.env` and fill it in.
3. `npm start`, then open http://localhost:3000

## Setup and deployment
1. **MongoDB Atlas** (mongodb.com): create a free cluster and a database user. Copy the Node.js connection string into `MONGODB_URI`, replace the password placeholder, and add the database name `dueboard` before the `?`. Under Network Access, add Render's outbound IP addresses. If you use `0.0.0.0/0` (any address), use a long random database password.
2. **Session secret:** run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
3. **GitHub:** push to a public repository. Check that `.env` is not listed. Run `npm install` first and commit `package-lock.json`.
4. **Render:** New > Web Service > pick the repo. Build command `npm install`, start command `npm start`. Add every variable from `.env.example`, plus `NODE_ENV=production`. Set `BASE_URL` to your Render URL with no trailing slash.
5. **Google** (console.cloud.google.com): set up the OAuth consent screen (Google Auth Platform) for external users, then create an OAuth client of type Web application. Add the redirect URI `https://YOUR-APP.onrender.com/auth/google/callback`. **Publish the app**, or add your marker as a test user; in testing mode only listed users can sign in.
6. **GitHub OAuth** (Settings > Developer settings > OAuth Apps): set the homepage to your Render URL and the callback to `https://YOUR-APP.onrender.com/auth/github/callback`.
7. Put both client IDs and secrets into Render, then redeploy.

For local sign-in, add `http://localhost:3000/auth/google/callback` to the Google client. Create a second GitHub OAuth app for the localhost callback. Leave `NODE_ENV` unset locally.
