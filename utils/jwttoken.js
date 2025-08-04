const jwt = require('jsonwebtoken');
const dotenv = require('dotenv').config();

const jwttoken = (email) =>{
    return jwt.sign(email,process.env.SECRET_KEY);
}


module.exports = jwttoken;