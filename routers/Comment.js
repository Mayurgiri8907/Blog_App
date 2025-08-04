const express = require('express');
const router = express.Router();
const jwtverify = require('../utils/jtwverify');
const {singlepostcommentheandler,createpostcommentheandler} = require('../controllers/commentcontroller');


/**
 * @swagger
 * /comment/{postid}:
 *   get:
 *     summary: Get all comments for a post by post ID
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: postid
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the post to fetch comments for
 *     responses:
 *       200:
 *         description: A list of comments
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 comment:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       postsid:
 *                         type: string
 *                       text:
 *                         type: string
 *       404:
 *         description: Data not found
 *       500:
 *         description: Server error
 */

router.get('/:postid', singlepostcommentheandler())

/**
 * @swagger
 * /comment/{postid}:
 *   post:
 *     summary: Create a comment on a specific post
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: postid
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the post to comment on
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: This is a comment
 *     responses:
 *       200:
 *         description: Comment is created successfully
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */

router.post("/:postid", jwtverify, createpostcommentheandler());

module.exports = router;