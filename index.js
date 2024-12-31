const DB = require('./db/db_connect')
const http = require('http')
// const flash = require("express-flash");
// const express_session = require("express-session");

require('dotenv').config()

const express = require('express')
const app = express()
const server = http.createServer(app)

app.use(express.json())

const passport = require('passport')
app.use(passport.initialize())
require('./middlewear/passport-config')(passport)

// const initializePassport=require('./passport-config')
// initializePassport(passport)
// require("./passport-config")(passport);

// const sessionExpress = express_session({
//   secret: process.env.SESSION_SECRET,
//   resave: false,
//   saveUninitialized: false

// })

// app.use(flash());
// app.use(sessionExpress)
// app.use(passport.initialize());
// app.use(passport.session());

app.use(express.json())

//routes
const userRouter = require('./routes/user')
const postRouter = require('./routes/post')
const authRouter = require('./routes/auth')
const { get_user, get_user_id } = require('./db/models/user')
const authenticateJwt = require('./middlewear/auth')
app.use('/auth', authRouter)
app.use('/posts', postRouter)
// app.use("/users",authenticateJwt,userRouter);
app.use('/users', userRouter)

async function startup() {
    await DB.init()
    const PORT = process.env.PORT
    server.listen(PORT, () => {
        console.log('Serwer dziala')
    })
}
startup().catch((err) => console.log(err))
