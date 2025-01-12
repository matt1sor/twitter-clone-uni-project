const { get_feed } = require('../db/models/post')

module.exports = (io) => {
    const connect = io.of('connect')

    connect.on('connect', async (socket) => {
        console.log('Socket.io: connected')

        try {
            const username = socket.request.user
            console.log(username)

            socket.on('allPosts', async (_data) => {
                const post_array = await get_feed()
                socket.emit('allPosts', post_array)
            })

            socket.on('disconnect', () => {
                console.log('Socket.io disconnected')
            })

            socket.on('error', (err) => {
                console.dir(err.message)
            })
        } catch (error) {
            console.error('Error with sockets')
        }
    })
}
