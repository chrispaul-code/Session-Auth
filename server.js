/************************************************
 * SESSION-BASED AUTHENTICATION USING EXPRESS
 * Tech Stack:
 * - Node.js
 * - Express
 * - MongoDB
 * - express-session
 * - connect-mongodb-session
 * - bcryptjs
 ************************************************/

const express = require("express");
const session = require("express-session");
const MongoDBSession = require("connect-mongodb-session")(session);
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

/************************************************
 * USER MODEL
 ************************************************/
const UserModel = require("./models/User");

/************************************************
 * APP INITIALIZATION
 ************************************************/
const app = express();

/************************************************
 * VIEW ENGINE & BODY PARSER
 ************************************************/
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

/************************************************
 * DATABASE CONNECTION
 ************************************************/
const mongoURL =
  "mongodb+srv://chrispaul1311:Gwagon1311@cluster0.qieipg6.mongodb.net/sessionAuth";

mongoose.connect(mongoURL).then(() => {
  console.log("MongoDB Connected Successfully");
});

/************************************************
 * SESSION STORE (MongoDB)
 * Stores session data persistently in DB
 ************************************************/
const store = new MongoDBSession({
  uri: mongoURL,
  collection: "mySessions",
});

/************************************************
 * SESSION CONFIGURATION
 ************************************************/
app.use(
  session({
    secret: "Key",              // used to sign session ID
    resave: false,              // do not save session if unchanged
    saveUninitialized: false,   // do not create empty sessions
    store: store,               // store sessions in MongoDB
  })
);

/************************************************
 * AUTH MIDDLEWARE
 * Protects private routes
 ************************************************/
const isAuth = (req, res, next) => {
  if (req.session.isAuth) {
    next(); // user authenticated
  } else {
    res.redirect("/login"); // not authenticated
  }
};

/************************************************
 * ROUTES
 ************************************************/

/* Landing Page */
app.get("/", (req, res) => {
  res.render("landing");
});

/* Login Page */
app.get("/login", (req, res) => {
  res.render("login");
});

/* Login Logic */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Check if user exists
  const user = await UserModel.findOne({ email });
  if (!user) {
    return res.redirect("/register");
  }

  // Compare hashed password
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.redirect("/login");
  }

  // Create session
  req.session.isAuth = true;

  res.redirect("/dashboard");
});

/* Register Page */
app.get("/register", (req, res) => {
  res.render("register");
});

/* Register Logic */
app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  // Check if user already exists
  let user = await UserModel.findOne({ email });
  if (user) {
    return res.redirect("/register");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create new user
  user = new UserModel({
    username,
    email,
    password: hashedPassword,
  });

  await user.save();
  res.redirect("/login");
});

/* Dashboard (Protected Route) */
app.get("/dashboard", isAuth, (req, res) => {
  res.render("dashboard");
});

/* Logout */
app.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) throw err;
    res.redirect("/login");
  });
});

/************************************************
 * SERVER START
 ************************************************/
app.listen(3000, () => {
  console.log("App listening on port 3000");
});


//mongodb+srv://chrispaul1311:Gwagon1311@cluster0.qieipg6.mongodb.net/