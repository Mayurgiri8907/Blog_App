const mongoose = require('mongoose');



const commentmodel = mongoose.Schema({
    content : {
        type : String,
        require : true
    },
    usersid : {
        type : mongoose.Schema.ObjectId,
        ref : "Usermodel"
    },
    postsid : {
        type : mongoose.Schema.ObjectId,
        ref : "Postmodel"
    }
    
    
})

module.exports = mongoose.model("comments",commentmodel);