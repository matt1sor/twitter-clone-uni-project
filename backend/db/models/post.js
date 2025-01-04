const { use } = require('passport')
const { runCommand, runCommandWithParams } = require('../db_connect')
const { create_edge } = require('./edges')
const { get_user_id, get_user } = require('./user')

exports.create_post = async function (
    username,
    content,
    replay = false,
    post_id = null
) {
    const parmeters = {
        username,
        content,
        createdAt: new Date(),
    }

    try {
        const new_post = await runCommandWithParams(
            'INSERT INTO Post SET posted_by= :username, content= :content, createdAt = :createdAt',
            {
                params: { ...parmeters },
            }
        )

        const user_id = await get_user_id(username)

        if (replay && post_id !== null) {
            await create_edge(
                `#${new_post[0]['@rid'].cluster}:${new_post[0]['@rid'].position}`,
                post_id,
                'Reply'
            )
        }

        await create_edge(
            `#${new_post[0]['@rid'].cluster}:${new_post[0]['@rid'].position}`,
            user_id,
            'CreatedBY'
        )
        return new_post
    } catch (err) {
        throw new Error(err)
    }
}

exports.get_user_post = async function (username) {
    try {
        const result = await runCommand(
            `SELECT * FROM Post WHERE posted_by = '${username}'`
        )

        return result
    } catch (err) {
        throw new Error(err)
    }
}

exports.get_all_posts = async function (username) {
    try {
        const user = await get_user(username)
        const muted_users = user.out_Mute.delegate.entries
        const followed_users = user.out_Follow.delegate.entries
    } catch (err) {}
}

exports.get_all_replys = async function (username, post_id) {}

// exports.get_post_from_user = async function () {}
// exports.get_post = async function () {}

// exports.edit_post = async function () {}
