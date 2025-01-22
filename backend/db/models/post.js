const { post } = require('../../routes/post')
const { extractId } = require('../../utils/utils')
const { runCommand, runCommandWithParams, runQuery } = require('../db_connect')
const { create_edge } = require('./edges')

exports.create_post = async function (
    user,
    content,
    imageURL = '',
    reply = false,
    post_id = null
) {
    const params = {
        username: user.username,
        content,
        imageURL,
        createdAt: new Date(),
        reply,
    }

    const user_id = extractId(user)

    const new_post = await runCommandWithParams(
        `INSERT INTO Post SET postedBy=${user_id}, username= :username, content= :content, imageURL= :imageURL, createdAt = :createdAt, reply = :reply`,
        {
            params,
        }
    )

    const firstNewPostId = new_post[0]['@rid']
    console.log(reply)
    console.log(post_id)

    if (reply && post_id) {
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

    return {
        postId: `#${firstNewPostId.cluster}:${firstNewPostId.position}`,
        postedBy: user_id,
    }
}
// SELECT *, (SELECT *FROM User WHERE @rid IN (SELECT out('CreatedBY') FROM Post WHERE @rid = $current.@rid)) AS userInfo FROM Post WHERE postedBy NOT IN [${mutedUsers.toString()}] ORDER BY createdAt DESC LIMIT ${limit} OFFSET ${offset}
// const realQurey = "SELECT * FROM Post WHERE postedBy NOT IN (SELECT out('Mute') FROM User WHERE username = 'USERNAME')"
exports.get_feed = async function (user, limit, offset) {
    const getMutedUsers = await runCommand(`SELECT out("Mute") 
    FROM User 
    WHERE username = "${user.username}"`)
    console.log(getMutedUsers)
    console.log(user.username)
    const recordId = getMutedUsers[0]['out("Mute")']
    const mutedUsers = recordId.map((el) => {
        return `#${el.cluster}:${el.position}`
    })

    const posts = await runCommand(
        `SELECT * FROM Post WHERE postedBy NOT IN [${mutedUsers.toString()}] AND reply = "false" ORDER BY createdAt DESC LIMIT ${limit} OFFSET ${offset}`
    )

    return posts
}

// const realQurey = "SELECT * FROM Post WHERE postedBy IN (SELECT out('Follow') FROM User WHERE username = 'USERNAME')"
exports.get_feed_followed = async function (user, limit, offset) {
    const getFollowedUsers = await runCommand(`SELECT out("Follow") 
    FROM User 
    WHERE username = "${user.username}"`)

    const recordId = getFollowedUsers[0]['out("Follow")']
    const followedUsers = recordId.map((el) => {
        return `#${el.cluster}:${el.position}`
    })

    const posts = await runCommand(
        `SELECT * FROM Post WHERE postedBy  IN [${followedUsers.toString()}] AND reply = "false" ORDER BY createdAt DESC LIMIT ${limit} OFFSET ${offset}`
    )

    // const posts = await runCommand(
    //     `SELECT *, (SELECT *
    //     FROM User
    //     WHERE @rid IN (SELECT out('CreatedBY') FROM Post WHERE @rid = $current.@rid)) AS userInfo FROM Post WHERE postedBy IN [${followedUsers.toString()}] ORDER BY createdAt DESC `
    // )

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

exports.get_all_posts_from_user = async function (user, limit, offset) {
    const posts = await runCommand(
        `SELECT * FROM Post WHERE username = "${user}" ORDER BY createdAt DESC LIMIT ${limit} OFFSET ${offset}`
    )

    return posts
}
// SELECT *, (SELECT in("Reply") FROM Post where username = "admin") as replys From Post where @rid in replys
exports.get_all_replys = async function (postId, limit, offset) {
    const getReplysId = await runCommand(
        `SELECT in("Reply") FROM Post where  @rid = "${postId}"`
    )
    const replysIds = getReplysId[0]['in("Reply")']
    const replysId = replysIds.map((el) => {
        return `#${el.cluster}:${el.position}`
    })

    const replys = await runCommand(
        `SELECT * FROM Post WHERE @rid IN [${replysId.toString()}] ORDER BY createdAt DESC LIMIT ${limit} OFFSET ${offset}`
    )

    return replys
}

// query SELECT *
// (SELECT avatarURL, username  FROM User WHERE @rid IN (SELECT out('CreatedBY') FROM Post WHERE @rid = $current.@rid)) AS userInfo
// FROM Post
