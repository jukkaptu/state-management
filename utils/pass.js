'use strict';
const passport = require('passport');
const Strategy = require('passport-local').Strategy;
const users = [
  {
    user_id: 1,
    name: 'Foo Bar',
    email: 'foo@bar.fi',
    password: 'foobar',
  },
  {
    user_id: 2,
    name: 'Bar Foo',
    email: 'bar@foo.fi',
    password: 'barfoo',
  },
];

const getUser = (id) => {
  const user = users.filter((usr) => {
    if (usr.user_id === id) {
      return usr;
    }
  });
  return user[0];
};

const getUserLogin = (email) => {
  const user = users.filter((usr) => {
    if (usr.email === email) {
      return usr;
    }
  });
  return user[0];
};

passport.serializeUser((user, done) => {
  console.log('serialize', user.user_id);
  done(null, user.user_id);
});

passport.deserializeUser(async (id, done) => {
  const user = getUser(id);
  console.log('deserialize', user);
  done(null, user);
});

passport.use(new Strategy(
  (username, password, done) => {
    const user = getUserLogin(username);
    
    if (user === undefined) {
      return done(null, false);
    }
    
    if (user.password !== password) {
      return done(null, false);
    }
    
    return done(null, user);
  }
));

module.exports = passport;