const express = require('express')
const jwt = require('jwt-decode')
const router = express.Router()
const {
    get_user,
    get_user_id,
    get_current_user,
    get_current_user_info,
} = require('../db/models/user')
const { create_edge } = require('../db/models/edges')

router.get('/', async (req, res) => {
    try {
        const header = req.headers.authorization.split(' ')
        const result = jwt.jwtDecode(header[1]).username
        const user = await get_current_user_info(result)
        res.status(200).send(user)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.get('/:username', async (req, res) => {
    const username = req.params.username
    // console.log(username)
    try {
        // const result = await get_user_id(username)
        const result = await get_user(username)
        // const new_res = result.createdAt
        // const result = await get_followed_users(username)

        res.status(200).send(result)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

router.post('/mute', async (req, res) => {
    try {
        const id_1 = await get_user_id(req.body.username1)
        const id_2 = await get_user_id(req.body.username2)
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
