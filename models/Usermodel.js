const mongoose = require('mongoose');
const dotenv = require('dotenv').config();

mongoose.connect(process.env.MONGOOSE_KEY);

const usermodel = mongoose.Schema({
    firstname : {
        type : String,
        require : true
    },
    lastname : {
        type : String,
        require : true
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        require : true,
        unique: true,
    },
    password : {
        type : String,
        require : true,
        min: [6, 'Must be at least 6'],
        max: 12
    },
    posts : [{
        type : mongoose.Schema.ObjectId,
        ref : "Postmodel"
    }],
    postcontent : [{
        type : String,
    }]
    
})

module.exports = mongoose.model("users",usermodel);