const express = require('express');
const bcrypt = require("bcryptjs");
const pool = require('../db/pool');

const signUpRouter = express.Router();

signUpRouter.get('/', (req, res) => {
  res.render('sign-up-form', {
    title: 'Register account for entering the club'
  });
});

signUpRouter.post("/", async (req, res, next) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
  await pool.query(
    'INSERT INTO users (username, password, member_status) VALUES ($1, $2, $3)',
    [req.body.username, hashedPassword, false]
  );
    res.redirect("/");
  } catch (error) {
      console.error(error);
      next(error);
    }
  });

module.exports = signUpRouter;
