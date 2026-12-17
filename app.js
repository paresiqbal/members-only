const express = require('express');
const session = require("express-session");
const passport = require("passport");

const indexRouter = require("./routes/indexRoute.js")
const signUpRouter = require("./routes/signUpRoute.js")
const signInRouter = require("./routes/signInRoute.js")
const signOutRouter = require("./routes/signOutRoute.js")
const cccRouter = require("./routes/cccRoute.js")
const messageRouter = require("./routes/messageRoute.js")
const adminRoomRouter = require("./routes/adminRoute.js")

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', `${__dirname}/views`);

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));
app.use(passport.initialize())
app.use(passport.session());
app.use(express.urlencoded({ extended: true }));

app.use('/', indexRouter);
app.use('/sign-up', signUpRouter);
app.use('/sign-in', signInRouter);
app.use('/sign-out', signOutRouter)
app.use('/cool-cool-club', cccRouter)
app.use('/messages', messageRouter)
app.use('/admin-room', adminRoomRouter)


app.listen(3000, () => {
  console.log('Server running on port 3000');
});