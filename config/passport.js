// Passport strategies for Google and GitHub sign-in (OAuth 2.0)
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');
const config = require('./index');

// Find the matching user, or create one on first sign-in
async function verify(accessToken, refreshToken, profile, done) {
  try {
    const user = await User.findOneAndUpdate(
      { provider: profile.provider, providerId: profile.id },
      { displayName: profile.displayName || profile.username || 'Student' },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    done(null, user);
  } catch (err) {
    done(err);
  }
}

passport.use(new GoogleStrategy({
  ...config.google,
  callbackURL: `${config.baseUrl}/auth/google/callback`,
  state: true // protects the login flow against forged requests
}, verify));

passport.use(new GitHubStrategy({
  ...config.github,
  callbackURL: `${config.baseUrl}/auth/github/callback`,
  state: true
}, verify));

// Only the user's database id is kept in the session
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try {
    done(null, (await User.findById(id)) || false);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;
