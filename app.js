'use strict';
const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const app = express();
const port = 3000;

const username = 'foo';
const password = 'bar';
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

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/form', (req, res) => {
  res.render('form');
});


app.get('/secret', (req, res) => {
  if (req.session.logged) {
    res.render('secret');
  } else {
    res.redirect('/form');
  }
});

app.post('/login', (req, res) => {
  const { username: reqUser, password: reqPassword } = req.body;

  if (reqUser === username && reqPassword === password) {
    req.session.logged = true;
    res.redirect('/secret');
  } else {
    req.session.logged = false;
    res.redirect('/form');
  }
});

app.get('/setCookie/:clr', (req, res) => {
  res.cookie('color', req.params.clr).send(`Cookie 'color' set to: ${req.params.clr}`);
});

app.get('/getCookie', (req, res) => {
  res.send(`Value of color cookie is: ${req.cookies.color}`);
});

app.get('/deleteCookie', (req, res) => {
  res.clearCookie('color').send("Cookie 'color' deleted");
});

app.listen(port, () => console.log(`Example app listening on port ${port}!`));