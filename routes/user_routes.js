const router = require('express').Router();

router.get('/getusers', (req, res) => {
    res.json({ message: 'User route is working' });
});

module.exports = router;