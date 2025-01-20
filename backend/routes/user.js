const express = require('express')
const router = express.Router()
const {
    get_user,
    get_user_id,
    get_current_user_followed_and_muted,
    get_user_avatar,
    get_user_profile_info,
} = require('../db/models/user')
const { create_edge } = require('../db/models/edges')
const { extractId } = require('../utils/utils')

router.get('/', async (req, res) => {
    try {
        const userInfo = await get_current_user_followed_and_muted(
            req.user.username
        )
        res.status(200).send(userInfo)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/:username', async (req, res) => {
    const username = req.params.username

    try {
        const result = await get_user_profile_info(username)

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.post('/mute', async (req, res) => {
    try {
        const id_1 = extractId(req.user)
        const muted_user = await get_user(req.body.username2)
        const id_2 = extractId(muted_user)
        const result = await create_edge(id_1, id_2, 'Mute')
        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.post('/follow', async (req, res) => {
    try {
        const id_1 = await get_user_id(req.body.username1)
        const id_2 = await get_user_id(req.body.username2)
        const result = await create_edge(id_1, id_2, 'Follow')

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.post('/unfollow', async (req, res) => {
    try {
        const id_1 = await get_user_id(req.body.username1)
        const id_2 = await get_user_id(req.body.username2)
        const result = await create_edge(id_1, id_2, 'Follow')

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

module.exports = router
