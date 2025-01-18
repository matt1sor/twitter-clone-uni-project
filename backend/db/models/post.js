const { extractId } = require('../../utils/utils')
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
    const user_id = await get_user_id(username)

    const new_post = await runCommandWithParams(
        `INSERT INTO Post SET postedBy=${user_id}, username= :username, content= :content, createdAt = :createdAt, replay = :replay`,
        {
            params,
        }
    )

    const firstNewPostId = new_post[0]['@rid']

    if (replay == true && post_id !== null) {
        await create_edge(
            `#${firstNewPostId.cluster}:${firstNewPostId.position}`,
            post_id,
            'Reply'
        )
    }

    // await create_edge(
    //     `#${firstNewPostId.cluster}:${firstNewPostId.position}`,
    //     user_id,
    //     'CreatedBy'
    // )

    return {
        postId: `#${firstNewPostId.cluster}:${firstNewPostId.position}`,
        postedBy: user_id,
    }
}

exports.get_feed = async function (username) {
    // const realQurey = "SELECT * FROM Post WHERE postedBy NOT IN (SELECT out('Mute') FROM User WHERE username = 'USERNAME')"
    // console.log(username)
    const getMutedUsers = await runCommand(`SELECT out("Mute") 
    FROM User 
    WHERE username = "${username}"`)
    const recordId = getMutedUsers[0]['out("Mute")']
    const mutedUsers = recordId.map((el) => {
        return `#${el.cluster}:${el.position}`
    })
    const posts = await runCommand(
        `SELECT FROM Post WHERE postedBy NOT IN [${mutedUsers.toString()}] ORDER BY createdAt DESC `
    )
    return posts
}

exports.get_feed_followed = async function (username) {
    // const realQurey = "SELECT * FROM Post WHERE postedBy IN (SELECT out('Follow') FROM User WHERE username = 'USERNAME')"
    // console.log(username)
    const getFollowedUsers = await runCommand(`SELECT out("Follow") 
    FROM User 
    WHERE username = "${username}"`)
    const recordId = getFollowedUsers[0]['out("Follow")']
    const followedUsers = recordId.map((el) => {
        return `#${el.cluster}:${el.position}`
    })
    console.log(followedUsers)
    const posts = await runCommand(
        `SELECT FROM Post WHERE postedBy IN [${followedUsers.toString()}] ORDER BY createdAt DESC `
    )
    return posts
}

exports.get_post_by_id = async function (id) {
    try {
        const post = await runCommand(`SELECT FROM POST WHERE @rid = ${id}`)
        return post
    } catch (error) {
        throw new Error('Post not found!')
    }
}

// exports.feed_load_more = async function (username) {
//     //load another extra 5 posts loaded for feed
// }

// exports.get_previous_posts = async function (username) {}

// exports.get_replays = async function (post_id) {}

// exports.get_all_replys_to_post = async function (post_id) {
//     const result = await runCommand()
// }
