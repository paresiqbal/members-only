
const express = require('express');
const pool = require('../db/pool');
const adminRoomRouter = express.Router();

const ADMIN_CODE = 'admin6969';

// GET: Display Admin Room
adminRoomRouter.get('/', async (req, res) => {
  if (!req.session.isAdmin) {
    return res.render('admin-room', {
      title: 'Admin Room',
      unlocked: false,
      error: null
    });
  }

  try {
    const { rows } = await pool.query(`
      SELECT
        messages.id,
        messages.message,
        messages.created_at,
        users.username
      FROM messages
      JOIN users ON messages.user_id = users.id
      ORDER BY messages.id DESC
    `);

    res.render('admin-room', {
      title: 'Admin Room',
      unlocked: true,
      messages: rows,
      error: null
    });

  } catch (err) {
    console.error(err);
    res.status(500).send('Something went wrong');
  }
});

// POST: Check admin code
adminRoomRouter.post('/', (req, res) => {
  const { adminCode } = req.body;

  if (adminCode === ADMIN_CODE) {
    req.session.isAdmin = true;
    return res.redirect('/admin-room');
  }

  res.render('admin-room', {
    title: 'Admin Room',
    unlocked: false,
    error: 'Wrong admin code!'
  });
});

// POST: Delete a message
adminRoomRouter.post('/messages/:messageId/delete', async (req, res) => {
  if (!req.session.isAdmin) {
    return res.status(403).send('Access denied!');
  }

  const { messageId } = req.params;

  if (!/^[1-9]\d*$/.test(messageId)) {
    return res.status(400).send('Invalid message ID');
  }

  try {
    await pool.query(
      'DELETE FROM messages WHERE id = $1',
      [messageId]
    );

    res.redirect('/admin-room');

  } catch (err) {
    console.error(err);
    res.status(500).send('Something went wrong');
  }
});

module.exports = adminRoomRouter;
