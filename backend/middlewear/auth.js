const passport = require('passport')
const { get_user } = require('../db/models/user')

const authenticateJwt = (req, res, next) => {
    passport.authenticate(
        'jwt',
        { session: false },
        async (err, username, info) => {
            if (err) {
                return res
                    .status(500)
                    .send({ message: 'Authentication error', error: err })
            }
            try {
                const user = await get_user(username)

                if (!user) throw new Error()

                req.user = user
                next()
            } catch {
                return res.status(401).send({ message: 'Unauthorized' })
            }
        }
    )(req, res, next)
}

module.exports = authenticateJwt
