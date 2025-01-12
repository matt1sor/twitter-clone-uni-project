const { runCommand, runCommandWithParams } = require('../db_connect')
const { create_edge } = require('./edges')
const { get_user_id, get_user } = require('./user')

exports.create_post = async function (
    username,
    content,
    replay = false,
    post_id = null
) {
    const params = {
        username,
        content,
        createdAt: new Date(),
        replay,
    }

    const new_post = await runCommandWithParams(
        'INSERT INTO Post SET posted_by= :username, content= :content, createdAt = :createdAt, replay = :replay',
        {
            params,
        }
    )

    const user_id = await get_user_id(username)

    const firstNewPostId = new_post[0]['@rid']

    if (replay == true && post_id !== null) {
        await create_edge(
            `#${firstNewPostId.cluster}:${firstNewPostId.position}`,
            post_id,
            'Reply'
        )
    }

    await create_edge(
        `#${firstNewPostId.cluster}:${firstNewPostId.position}`,
        user_id,
        'CreatedBy'
    )

    return new_post
}

exports.get_feed = async function () {
    const posts = await runCommand('SELECT * FROM POST')

    return posts
}

exports.feed_load_more = async function (username) {
    //load another extra 5 posts loaded for feed
}

exports.get_previous_posts = async function (username) {}

exports.get_replays = async function (post_id) {}

exports.get_all_replys_to_post = async function (post_id) {
    const result = await runCommand()
}
