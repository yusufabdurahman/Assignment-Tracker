// Application entry point
const path = require('path');
const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const config = require('./config');
const connectDB = require('./config/db');
const passport = require('./config/passport');
const csrf = require('./middleware/csrf');

const app = express();

// Render sits behind a proxy; this is needed for secure cookies
app.set('trust proxy', 1);

// EJS templating and static files
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));

// Sessions are stored in MongoDB so logins survive restarts
app.use(session({
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: config.mongoUri }),
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProduction,
    maxAge: 1000 * 60 * 60 * 24
  }
}));

app.use(passport.initialize());
app.use(passport.session());

// Make the signed-in user available to every view
app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  res.locals.csrfToken = '';
  next();
});
app.use(csrf);

// Routes
app.use('/', require('./routes'));
app.use('/auth', require('./routes/auth'));
app.use('/assignments', require('./routes/assignments'));

// 404 page
app.use((req, res) => {
  res.status(404).render('errors/error', { title: 'Not found', message: 'That page does not exist.' });
});

// General error handler (details are logged, not shown to visitors)
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.locals.currentUser = res.locals.currentUser || null;
  res.locals.csrfToken = res.locals.csrfToken || '';
  res.status(500).render('errors/error', { title: 'Server error', message: 'Something went wrong. Please try again.' });
});

// Connect to the database first, then start the server
connectDB()
  .then(() => app.listen(config.port, () => console.log(`Server running on port ${config.port}`)))
  .catch((err) => {
    console.error('Could not start:', err.message);
    process.exit(1);
  });
