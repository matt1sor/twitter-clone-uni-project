const { runCommand, runCommandWithParams } = require('../db_connect')
const { extractId } = require('../../utils/utils')

exports.create_user = async function (username, email, password) {
    const query =
        'INSERT INTO User SET username = :username, email = :email, password = :password, createdAt = :createdAt;'

    const parmeters = {
        username,
        email,
        password,
        createdAt: new Date(),
    }

    try {
        const result = await runCommandWithParams(query, {
            params: { ...parmeters },
        })

        return result[0]
    } catch (err) {
        throw new Error('ERROR: User already exists!')
    }
}

exports.get_user = async function (username) {
    try {
        const [user] = await runCommand(
            `SELECT * FROM User WHERE username = '${username}';`
        )

        return user
    } catch (error) {
        throw new Error('User not found')
    }
}

exports.get_current_user_info = async function (username) {
    try {
        const [user] = await runCommand(
            `SELECT username, @rid as id, out("Follow") as following, out("Mute") as muted FROM User WHERE username = '${username}';`
        )
        return user
    } catch (error) {
        throw new Error('User not found')
    }
}

exports.get_user_id = async function (username) {
    try {
        const [user] = await runCommand(
            `SELECT * FROM User WHERE username = '${username}';`
        )

        return extractId(user)
    } catch (error) {
        throw new Error('User not Found')
    }
}

//find all followers
