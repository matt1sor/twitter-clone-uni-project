const express = require('express')
const router = express.Router()
const { create_post, get_user_post } = require('../db/models/post')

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
            '#37:11'
        )

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/:username', async (req, res) => {
    try {
        const result = await get_user_post(req.params.username)

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

module.exports = router
