const express = require('express')
const jwt = require('jwt-decode')
const router = express.Router()
const {
    create_post,
    get_user_post,
    get_feed,
    get_post_by_id,
    get_all_posts_from_user,
    get_feed_followed,
    get_all_replys,
} = require('../db/models/post')

router.post('/create', async (req, res) => {
    try {
        const result = await create_post(
            req.user,
            req.body.content,
            req.body.imageURL
        )

        req.io.emit('newPost', {
            id: result.postId,
            postedBy: result.postedBy,
        })
        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.post('/reply', async (req, res) => {
    try {
        const result = await create_post(
            req.user,
            req.body.content,
            req.body.imageURL,
            req.query.reply,
            req.query.postId
        )

        // req.io.emit('newReply', {
        //     id: result.postId,
        //     postedBy: result.postedBy,
        // })

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/replys', async (req, res) => {
    try {
        const result = await get_all_replys(
            req.query.replyTo,
            req.query.limit,
            req.query.offset
        )

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/feed', async (req, res) => {
    try {
        const result = await get_feed(
            req.user,
            req.query.limit,
            req.query.offset
        )

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/feed/follow', async (req, res) => {
    try {
        const result = await get_feed_followed(
            req.user,
            req.query.limit,
            req.query.offset
        )

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/', async (req, res) => {
    try {
        const result = await get_all_posts_from_user(
            req.query.username,
            req.query.limit,
            req.query.offset
        )

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/:id', async (req, res) => {
    try {
        const result = await get_post_by_id(`#${req.params.id}`)

        res.send(result)
    } catch (err) {
        res.status(500).send(err.message)
    }
})

module.exports = router
