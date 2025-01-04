const { runCommand, runCommandWithParams } = require('../db_connect')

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
        const user = await runCommand(
            `SELECT * FROM User WHERE username = '${username}';`
        )
        if (user[0].username == username) {
            return user[0]
        }
    } catch (error) {
        throw new Error('User not found')
    }
}

exports.get_user_id = async function (username) {
    try {
        const user = await runCommand(
            `SELECT * FROM User WHERE username = '${username}';`
        )
        if (user[0].username == username) {
            return `#${user[0]['@rid'].cluster}:${user[0]['@rid'].position}`
        }
    } catch (error) {
        throw new Error('User not Found')
    }
}

// exports.get_all_users= async function(){

// }

// exports.edit_user()  = async function(){

// }
