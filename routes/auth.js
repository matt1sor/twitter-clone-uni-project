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
            res.status(201).send(new_user)
        }
    } catch (error) {
        // console.error(error)
        res.status(400).send(error.message)
    }
})

router.post('/login', async (req, res) => {
    try {
        const user = await get_user(req.body.username)

        if (!user.success) {
            return res.status(401).send({
                message: `User not found!`,
            })
        }
        const authenticated = await bcrypt.compare(
            req.body.password,
            user.body.password
        )

        if (!authenticated) {
            return res.status(401).send({
                message: 'Wrong username or password',
            })
        }

        const token = jwt.sign({ username: user.body.username }, secretKey, {
            expiresIn: '1h',
        })

        res.status(200).send({
            success: true,
            Authorization: `Bearer ${token}`,
        })
    } catch (err) {
        res.status(500).send(err)
    }
})

// LOCAL STRATEGY
// router.post("/login", async (req, res, next) => {
//   passport.authenticate("local", { failureFlash: true }, (err, user, info) => {
//     if (err) {
//       console.log(err);
//       return next(err);
//     }
//     if (!user) {
//       return res.status(401).json({ message: info.message });
//     }
//     req.logIn(user, (err) => {
//       if (err) {
//         return next(err);
//       }

//       return res.send(user);

//     });
//   }
//   )(req, res, next);

// });

module.exports = router
