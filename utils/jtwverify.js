const jwt = require('jsonwebtoken');
const dotenv = require('dotenv').config();

const jwtverify = (req, res, next) => {
    if(req.cookies.token == "")
    {
        return res.status(401).send('Please login');
    }
    else{
         try {
                const data = jwt.verify(req.cookies.token, process.env.SECRET_KEY);
                req.user = data;
                next();
        } catch (err) {
                return res.status(403).send('Invalid or expired token');
        }
    }

    
};


module.exports = jwtverify;