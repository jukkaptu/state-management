'use strict';
const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const passport = require('./utils/pass'); 
const app = express();
const port = 3000;

const loggedIn = (req, res, next) => {
  if (req.user) {
    next();
  } else {
    res.redirect('/form');
  }
};

app.set('views', './views');
app.set('view engine', 'pug');

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'vähän-salaisempi-avain-123',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/form', (req, res) => {
  res.render('form');
});

app.get('/secret', loggedIn, (req, res) => {
  res.render('secret');
});

app.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      console.log('Logout error');
    }
    res.redirect('/');
  });
});

app.post('/login',
  passport.authenticate('local', { failureRedirect: '/form' }),
  (req, res) => {
    console.log('success');
    res.redirect('/secret');
  }
);

app.listen(port, () => console.log(`Example app listening on port ${port}!`));