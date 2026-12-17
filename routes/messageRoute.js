const express = require('express');
const messageRouter = express.Router();
const pool = require('../db/pool');


messageRouter.post('/', async (req, res) => {
    const { message } = req.body;
    const userId = req.user.id;

    try {
    await pool.query(
        'INSERT INTO messages (user_id, message) VALUES ($1, $2)',
        [userId, message]
    );

    return res.redirect('/');
    } catch (err) {
        console.error(err);
        return res.status(500).send('Something went wrong');
    }
});

module.exports = messageRouter;