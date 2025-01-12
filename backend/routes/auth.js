const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { create_user, get_user } = require('../db/models/user')
const secretKey = process.env.JWT_SECRET || 'projektY'

router.post('/register', async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10)
        const new_user = await create_user(
            req.body.username,
            req.body.email,
            hashedPassword
        )

        if (new_user) {
            res.status(201)
        } else {
            res.sendStatus(500)
        }
    } catch (error) {
        res.status(400).send(error.message)
    }
})

router.post('/login', async (req, res) => {
    try {
        const user = await get_user(req.body.username)

        const authenticated = await bcrypt.compare(
            req.body.password,
            user.password
        )

        if (!authenticated) {
            return res.status(401).send({
                message: 'Wrong username or password',
            })
        }

        const token = jwt.sign({ username: req.body.username }, secretKey, {
            expiresIn: '1h',
        })

        res.status(200).send(token)
    } catch (err) {
        res.status(500).send(err)
    }
})

module.exports = router
