const express = require('express');
const signOutRouter = express.Router();

signOutRouter.get('/', (req, res) => {
    req.logout((err) => {
        if (err) {
        return next(err);
        }
        res.redirect("/");
    });
});

module.exports = signOutRouter;
