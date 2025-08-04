const express = require('express');
const router = express.Router();


router.get("/",(req,res) => {
    res.send('Hello Welcome To My Blog App');
})

module.exports = router;