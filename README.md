# DueBoard: Assignment Tracker

A secure CRUD web app for INFR3120, built with Node.js, Express, MongoDB, Mongoose and EJS.

## Links

**Live site:** https://assignment-tracker-qrpo.onrender.com

**Assignment directory:** https://assignment-tracker-qrpo.onrender.com/assignments

**Sign-in page:** https://assignment-tracker-qrpo.onrender.com/login

**Privacy policy:** https://assignment-tracker-qrpo.onrender.com/privacy

**GitHub repository:** https://github.com/yusufabdurahman/Assignment-Tracker

**Project plan:** [Project_Plan.docx](docs/Project_Plan.docx)

## Features

Public splash page and assignment directory

Sign in with Google or GitHub (Passport, OAuth 2.0)

Only signed-in users can create, update or delete, and only their own records

Delete confirmation pop-up

CSRF protection, HTTP-only cookies, sessions stored in MongoDB and server-side validation

## Styling References

**Bootstrap 5.3.3** (third-party, loaded through jsDelivr and referenced in `views/partials/header.ejs`): https://getbootstrap.com

**Custom CSS:** `public/css/style.css` contains the custom styling for this project

## Project Structure

**config/** Settings, database and Passport

**models/** Mongoose data models

**controllers/** Application logic

**routes/** Page and sign-in routes

**middleware/** Access control and CSRF protection

**views/** EJS templates

**public/** CSS file

Secrets are stored in `.env` locally (ignored by Git) and in Render environment variables. The files in `config/` contain no passwords.

## Run Locally (Node 20+)

**Step 1:** Run `npm install`

**Step 2:** Copy `.env.example` to `.env` and fill it in

**Step 3:** For local sign-in, set up localhost callback addresses (see below)

**Step 4:** Run `npm start`, then open http://localhost:3000

For Google, add `http://localhost:3000/auth/google/callback` as a redirect URI. For GitHub, create a second OAuth app with the callback `http://localhost:3000/auth/github/callback` and use its ID and secret locally. Leave `NODE_ENV` unset.

## Deployment

**MongoDB Atlas:** Create a cluster and database user, set `MONGODB_URI` with the database name `dueboard`, and allow Render to connect under Network Access

**Render:** Use build command `npm install` and start command `npm start`. Add the variables from `.env.example`, set `NODE_ENV=production`, and set `BASE_URL` to the live site address with no trailing slash

**Google redirect URI:** `https://assignment-tracker-qrpo.onrender.com/auth/google/callback`

**GitHub callback URL:** `https://assignment-tracker-qrpo.onrender.com/auth/github/callback`