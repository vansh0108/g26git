const router = require('express').Router();


router.get('/getblogs', (req, res) => {
   res.json({ message: 'ok' });
});

module.exports = router;

