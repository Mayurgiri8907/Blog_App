const posts = require('../models/Postmodel');


const allpostheandler = () => {
    return async (req,res) => {
    try {
        const post = await posts.find();
        if(post.length <= 0){
            res.send('post not found');
        }else{

            res.status(200).json({post});
        }
    } catch (error) {
        
    }
}
}
const createpostheandler = () => {
    return async (req,res) => {
    try {
        const {posttitle,content} = req.body;

        const post = await posts.create({
            posttitle,
            content
        })

        res.send('post is cretaed successfully...');
    } catch (error) {
        
    }
}
}
const singlepostheandler = () => {
    return async (req,res) => {
    try {
        const postid = req.params.postid;
        const post = await posts.findOne({_id : postid});
        if(!post){
            res.send('post not found');
        }else{

            res.status(200).json({post});
        }
    } catch (error) {
        res.status(404).send('post not found');
    }
}
}
const deletepostheandler = () => {
    return async (req,res) => {
    try {
        const postid = req.params.postid;
        const post = await posts.deleteOne({_id : postid});
        if(!post){
            res.send('post not found');
        }else{

            res.status(200).send('record delete succeessfully...');
        }
    } catch (error) {
        res.status(404).send('post not found');
    }
}
}
const updatepostheandler = () => {
    return async (req, res) => {
    try {
        const postid = req.params.postid;
        const { posttitle, content } = req.body;

        if (!posttitle || !content) {
            return res.status(400).send("posttitle and content are required");
        }

        const post = await posts.updateOne(
            { _id: postid },
            { $set: { posttitle, content } }
        );

        if (post.matchedCount === 0) {
            return res.status(404).send("Post not found");
        }

        res.status(200).send("Post updated successfully");
    } catch (error) {
        res.status(500).send("An error occurred while updating the post");
    }
}
}

module.exports = {
    allpostheandler,
    createpostheandler,
    singlepostheandler,
    deletepostheandler,
    updatepostheandler
}