const OrientDBClient = require('orientjs').OrientDBClient

let client
let session

const DB_NAME = 'testdb'
const USERNAME = process.env.DB_USER
const PASSWORD = process.env.DB_PASSWORD

class Database {
    async init() {
        await new Promise((resolve) => {
            setTimeout(() => {
                resolve()
            }, 10000)
        })
        await this.connect()
        await this.setupClasses()
    }

    async connect() {
        client = await OrientDBClient.connect({
            host: process.env.DB_HOST,
            port: 2424,
        })

        const isDatabasePresent = await client.existsDatabase({
            name: DB_NAME,
            username: USERNAME,
            password: PASSWORD,
        })

        // console.log('CREDENTIALS', {
        //     name: DB_NAME,
        //     username: USERNAME,
        //     password: PASSWORD,
        // })

        if (!isDatabasePresent) {
            await client.createDatabase({
                name: DB_NAME,
                username: USERNAME,
                password: PASSWORD,
            })
        }

        await this.createSession()
    }

    async createSession() {
        session = await client.session({
            name: DB_NAME,
            username: USERNAME,
            password: PASSWORD,
        })
    }

    async runQuery(...args) {
        const result = await session.query(...args).all()

        return result
    }

    async setupClasses() {
        const existsUser = await this.runCommand(
            'CREATE CLASS User IF NOT EXISTS EXTENDS V'
        )
        const existsPost = await this.runCommand(
            'CREATE CLASS Post IF NOT EXISTS EXTENDS V'
        )
        await this.runCommand('CREATE CLASS Follow IF NOT EXISTS EXTENDS E')
        await this.runCommand('CREATE CLASS Mute IF NOT EXISTS EXTENDS E')
        await this.runCommand('CREATE CLASS CreatedBY IF NOT EXISTS EXTENDS E')
        await this.runCommand('CREATE CLASS Reply IF NOT EXISTS EXTENDS E')

        if (existsUser.length === 1) {
            const commandUser = [
                'CREATE PROPERTY User.username STRING',
                'CREATE PROPERTY User.email STRING',
                'CREATE PROPERTY User.password STRING',
                'CREATE PROPERTY User.avatarURL STRING',
                'CREATE PROPERTY User.createdAt DATETIME',
                'CREATE INDEX User.username UNIQUE',
                'CREATE INDEX User.email UNIQUE',
            ]
            for (let i = 0; i < commandUser.length; i++) {
                await this.runCommand(commandUser[i])
            }
        }

        if (existsPost.length === 1) {
            const commandsPost = [
                'CREATE PROPERTY Post.postedBy STRING',
                'CREATE PROPERTY Post.username STRING',
                'CREATE PROPERTY Post.content STRING',
                'CREATE PROPERTY Post.imageURL STRING ',
                'CREATE PROPERTY Post.createdAt DATETIME',
                'CREATE PROPERTY Post.reply BOOLEAN',
            ]
            for (let i = 0; i < commandsPost.length; i++) {
                await this.runCommand(commandsPost[i])
            }
        }

        // if (existsFollow.length === 1) {
        //     await this.runCommand('CREATE PROPERTY Follow.date_follow DATETIME')
        // }
        // if (existsMute.length === 1) {
        //     await this.runCommand('CREATE PROPERTY Mute.date_follow DATETIME')
        // }
    }

    async runCommand(...args) {
        return await session.command(...args).all()
    }

    async runCommandWithParams(query, parmeters) {
        return session.command(query, parmeters).all()
    }
}

module.exports = new Database()
