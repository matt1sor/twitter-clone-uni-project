const express = require('express')
const router = express.Router()
const {
    get_user,
    get_user_id,
    get_current_user_followed_and_muted,
    get_user_avatar,
    get_user_profile_info,
} = require('../db/models/user')
const { create_edge, delete_edge } = require('../db/models/edges')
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

router.post('/mute/:username', async (req, res) => {
    try {
        const id_1 = extractId(req.user)
        const muted_user = await get_user(req.params.username)
        const id_2 = extractId(muted_user)
        await create_edge(id_1, id_2, 'Mute')
        // await delete_edge(id_1, id_2, 'Follow')

        // req.io.emit('newMute', {
        //     user: id_1,
        //     muted: id_2,
        // })

        res.sendStatus(200)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.post('/follow/:username', async (req, res) => {
    try {
        const id_1 = extractId(req.user)
        const followed_user = await get_user(req.params.username)
        const id_2 = extractId(followed_user)
        console.log(id_1, id_2)

        await create_edge(id_1, id_2, 'Follow')

        // req.io.emit('newFollow', {
        //     user: id_1,
        //     followed: id_2,
        // })
        res.sendStatus(200)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.post('/unfollow/:username', async (req, res) => {
    try {
        const id_1 = extractId(req.user)
        const unfollowed_user = await get_user(req.params.username)
        const id_2 = extractId(unfollowed_user)

        await delete_edge(id_1, id_2, 'Follow')

        res.sendStatus(200)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

module.exports = router
