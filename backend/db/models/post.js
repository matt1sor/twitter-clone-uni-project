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
        replay,
    }

    try {
        const new_post = await runCommandWithParams(
            'INSERT INTO Post SET posted_by= :username, content= :content, createdAt = :createdAt, replay = :replay',
            {
                params: { ...parmeters },
            }
        )

        const user_id = await get_user_id(username)

        if (replay == true && post_id !== null) {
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
        // if (new_post !== null) {
        //     runCommand(
        //         `DELETE VERTEX Post WHERE @rid = #${new_post[0]['@rid'].cluster}:${new_post[0]['@rid'].position}`
        //     )
        // }
        throw new Error(err)
    }
}

exports.get_feed = async function (username) {}

exports.get_all_replys_to_post = async function (post_id) {
    try {
        const result = await runCommand()
    } catch (err) {
        throw new Error(err)
    }
}

// exports.get_all_posts = async function (username) {
//     try {
//         const user = await get_user(username)
//         const muted_users = user.out_Mute.delegate.entries
//         const followed_users = user.out_Follow.delegate.entries
//     } catch (err) {}
// }
