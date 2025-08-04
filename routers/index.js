const express = require('express');
const router = express.Router();


router.get("/",(req,res) => {
    res.send('Hello Welcome To My Blog App <br><br> ALL API ENDPOINT AND SWAGGER DOCUMENTS OF API ARE <br><br> <b> /api-doc ROUTE <b>');
})

module.exports = router;