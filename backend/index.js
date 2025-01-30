const DB = require('./db/db_connect')
const http = require('http')
const cors = require('cors')
const path = require('path')
const { Server } = require('socket.io')

require('dotenv').config()

const express = require('express')
const app = express()
const server = http.createServer(app)
app.use(express.json())

app.use(cors())

app.use(express.static(path.join(__dirname, './public')))

const passport = require('passport')
app.use(passport.initialize())
require('./middlewear/passport-config')(passport) / app.use(express.json())

const userRouter = require('./routes/user')
const postRouter = require('./routes/post')
const authRouter = require('./routes/auth')
const authenticateJwt = require('./middlewear/auth')

const io = new Server(server, {
    cors: {
        origin: '*',
        allowedHeaders: ['Authorization'],
        methods: ['GET', 'POST'],
    },
})

io.engine.use((req, res, next) => {
    const isHandshake = req._query.sid === undefined
    if (isHandshake) {
        passport.authenticate('jwt', { session: false })(req, res, next)
    } else {
        next()
    }
})

io.on('connection', (socket) => {
    console.log('user connected')

    socket.on('disconnect', () => {
        console.log('DISCON')
    })
})
app.use((req, _res, next) => {
    req.io = io

    next()
})

const backendRoutes = () => {
    const router = express.Router()
    router.use('/auth', authRouter)
    router.use('/posts', authenticateJwt, postRouter)
    router.use('/user', authenticateJwt, userRouter)

    return router
}

app.use('/api', backendRoutes())

app.use('*', (_, res) => {
    res.redirect('/')
})

async function startup() {
    await DB.init()
    const PORT = process.env.PORT
    server.listen(PORT, () => {
        console.log('Serwer dziala')
    })
}
startup().catch((err) => console.log(err))
