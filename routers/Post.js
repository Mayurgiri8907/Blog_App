const express = require('express');
const router = express.Router();
const {allpostheandler,createpostheandler,singlepostheandler,deletepostheandler,updatepostheandler} = require('../controllers/postcontroller');
const jwtverify = require('../utils/jtwverify');


/**
 * @swagger
 * /post:
 *   get:
 *     summary: Get all posts
 *     tags: [Posts]
 *     responses:
 *       200:
 *         description: A list of posts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 post:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       title:
 *                         type: string
 *                       content:
 *                         type: string
 *       404:
 *         description: No posts found
 *       500:
 *         description: Server error
 */
router.get("/", allpostheandler())


/**
 * @swagger
 * /post:
 *   post:
 *     summary: Create a new post
 *     tags: [Posts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - posttitle
 *               - content
 *             properties:
 *               posttitle:
 *                 type: string
 *                 example: My First Blog
 *               content:
 *                 type: string
 *                 example: This is the content of the blog post.
 *     responses:
 *       200:
 *         description: Post created successfully
 *       500:
 *         description: Server error
 */

router.post("/",jwtverify, createpostheandler())


/**
 * @swagger
 * /post/{postid}:
 *   get:
 *     summary: Get a post by its ID
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: postid
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the post to retrieve
 *     responses:
 *       200:
 *         description: Post found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 post:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     posttitle:
 *                       type: string
 *                     content:
 *                       type: string
 *       404:
 *         description: Post not found
 */

router.get("/:postid", singlepostheandler())


/**
 * @swagger
 * /post/{postid}:
 *   delete:
 *     summary: Delete a post by its ID
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: postid
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the post to delete
 *     responses:
 *       200:
 *         description: Post deleted successfully
 *       404:
 *         description: Post not found
 *       500:
 *         description: Server error
 */
router.post("/delete/:postid",jwtverify, deletepostheandler())

/**
 * @swagger
 * /post/{postid}:
 *   put:
 *     summary: Update a post by its ID
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: postid
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the post to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - posttitle
 *               - content
 *             properties:
 *               posttitle:
 *                 type: string
 *                 example: Updated Title
 *               content:
 *                 type: string
 *                 example: Updated content of the post.
 *     responses:
 *       200:
 *         description: Post updated successfully
 *       400:
 *         description: posttitle and content are required
 *       404:
 *         description: Post not found
 *       500:
 *         description: An error occurred while updating the post
 */

router.post("/update/:postid", jwtverify, updatepostheandler());


module.exports = router;