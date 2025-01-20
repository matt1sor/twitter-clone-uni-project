const { runCommand, runCommandWithParams } = require('../db_connect')
const { extractId } = require('../../utils/utils')

exports.create_user = async function (
    username,
    email,
    password,
    avatarURL = 'https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg'
) {
    const query =
        'INSERT INTO User SET username = :username, email = :email, password = :password, avatarURL= :avatarURL, createdAt = :createdAt;'

    const parmeters = {
        username,
        email,
        password,
        avatarURL,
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

exports.get_user_profile_info = async function (username) {
    try {
        const [user] = await runCommand(
            `SELECT @rid, createdAt, username FROM User WHERE username = '${username}'`
        )

        return user
    } catch (error) {
        throw new Error('User not found')
    }
}

exports.get_current_user_followed_and_muted = async function (username) {
    try {
        const [user] = await runCommand(
            `SELECT username, @rid as id, out("Follow") as following, out("Mute") as muted FROM User WHERE username = '${username}';`
        )
        return user
    } catch (error) {
        throw new Error('User not found')
    }
}
