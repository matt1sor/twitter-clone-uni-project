const express = require('express')
const router = express.Router()
const { create_post, get_user_post, get_feed } = require('../db/models/post')

router.post('/create', async (req, res) => {
    try {
        const result = await create_post(req.body.username, req.body.content)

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

// router.get('/:username', async (req, res) => {
//     try {
//         const result = await get_user_post(req.params.username)

//         res.status(200).send(result)
//     } catch (error) {
//         res.status(500).send(error.message)
//     }
// })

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
        const result = await get_feed(req.params.username)

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

module.exports = router
