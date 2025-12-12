// OAuth demo
const express = require('express');
const passport = require('passport');
const app = express();
app.use(passport.initialize());
app.get('/auth', passport.authenticate('oauth2'));
app.listen(3000);