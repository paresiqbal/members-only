const express = require('express');
const pool = require('../db/pool');
const cccRouter = express.Router();

const SECRET_CODE = '6969';

cccRouter.get('/', async (req, res) => {
  const { rows } = await pool.query(`
    SELECT
      messages.message,
      messages.created_at,
      users.username
    FROM messages
    JOIN users ON messages.user_id = users.id
    ORDER BY messages.id DESC
  `);

  if (req.session.isClubMember) {
    return res.render('cool-cool-club', {
      title: 'Welcome to Cool Cool Club',
      user: req.user,
      messages: rows,
      unlocked: true,
      error: null
    });
  }
  res.render('cool-cool-club', {
    title: 'Welcome to Cool Cool Club',
    user: req.user,
    messages: rows,
    unlocked: false,
    error: null
  });
});

cccRouter.post('/', (req, res) => {
  const { secretCode } = req.body;

  if (secretCode === SECRET_CODE) {
    req.session.isClubMember = true;
    return res.redirect('/cool-cool-club');
  }

  res.render('cool-cool-club', {
    title: 'Welcome to Cool Cool Club',
    user: req.user,
    unlocked: false,
    error: 'Wrong secret code!'
  });
});

module.exports = cccRouter;