const mongoose = require('mongoose');



const postmodel = mongoose.Schema({
    posttitle : {
        type : String,
        require : true
    },
    content : {
        type : String,
        require : true
    },
    
    
})

module.exports = mongoose.model("post",postmodel);