const express = require('express')
const jwt = require('jwt-decode')
const router = express.Router()
const {
    create_post,
    get_user_post,
    get_feed,
    get_post_by_id,
} = require('../db/models/post')

router.post('/create', async (req, res) => {
    try {
        const header = req.headers.authorization.split(' ')
        const username = jwt.jwtDecode(header[1]).username

        const result = await create_post(username, req.body.content)

        console.log(result)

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
            req.body.username,
            req.body.content,
            true,
            req.body.post_id
        )

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/replys', async (req, res) => {
    try {
        const result = await get_user_post(req.params.username)

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/feed', async (req, res) => {
    try {
        const header = req.headers.authorization.split(' ')
        const username = jwt.jwtDecode(header[1]).username

        const result = await get_feed(username)

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/:id', async (req, res) => {
    try {
        console.log(req.params.id)

        const result = await get_post_by_id(`#${req.params.id}`)

        res.send(result)
    } catch (err) {
        res.status(500).send(err.message)
    }
})

module.exports = router
