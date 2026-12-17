const express = require('express');
const pool = require('../db/pool');
const indexRouter = express.Router();

indexRouter.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT message FROM messages ORDER BY id DESC');
    res.render('index', {
      title: 'Welcome to the club',
      user: req.user,
      messages: rows
    });
  } catch (err) {
    next(err);
  }
});

module.exports = indexRouter;
