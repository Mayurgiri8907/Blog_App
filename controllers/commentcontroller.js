const comments = require('../models/Comments');
const users = require('../models/Usermodel');


const singlepostcommentheandler = () => {
    return async (req,res) => {
    try {
        const postid = req.params.postid;
        const comment = await comments.find({postsid : postid});

        if(!comment){
            res.status(404).send('data not found');
        }
        else{
            res.status(200).json({comment});
        }
    } catch (error) {
        res.status(404).send('data not found');
        
    }
}
}
const createpostcommentheandler = () => {
    return async (req, res) => {
    try {
        const { content } = req.body;
        const userEmail = req.user;
        const postid = req.params.postid;

        const user = await users.findOne({ email: userEmail });
        if (!user) return res.status(404).send("User not found");


        const comment = await comments.create({
            content,
            usersid: user._id,     
            postsid: postid        
        });


        res.send('Comment is created successfully.');

    } catch (error) {
        res.status(500).send('Server error');
    }
}
}


module.exports = {
    singlepostcommentheandler,
    createpostcommentheandler
}