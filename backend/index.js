const DB = require('./db/db_connect')
const http = require('http')
const cors = require('cors')
const { Server } = require('socket.io')

require('dotenv').config()

const express = require('express')
const app = express()
const server = http.createServer(app)

app.use(express.json())

app.use(cors())

const passport = require('passport')
app.use(passport.initialize())
require('./middlewear/passport-config')(passport) / app.use(express.json())

const userRouter = require('./routes/user')
const postRouter = require('./routes/post')
const authRouter = require('./routes/auth')
const { get_user, get_user_id } = require('./db/models/user')
const authenticateJwt = require('./middlewear/auth')
app.use('/auth', authRouter)
app.use('/posts', authenticateJwt, postRouter)
app.use('/user', authenticateJwt, userRouter)

const socketFunc = require('./socket/socket')
const io = new Server(server, {
    cors: {
        origin: ['http://localhost:5173'],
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
socketFunc(io)

async function startup() {
    await DB.init()
    const PORT = process.env.PORT
    server.listen(PORT, () => {
        console.log('Serwer dziala')
    })
}
startup().catch((err) => console.log(err))
