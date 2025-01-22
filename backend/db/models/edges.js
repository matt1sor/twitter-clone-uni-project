const { runCommand } = require('../db_connect')

async function check_if_edge_exists(id_1, id_2, edge_type) {
    const result = await runCommand(
        `SELECT * FROM ${edge_type} WHERE out =${id_1} AND in = ${id_2}`
    )

    return result.length > 0
}

exports.create_edge = async function (id_1, id_2, edge_type) {
    try {
        if (edge_type === 'Follow' && id_1 === id_2) {
            throw new Error('You can not follow yourself')
        }
        if (edge_type === 'Mute' && id_1 === id_2) {
            throw new Error('You can not mute yourself')
        }

        const exists = await check_if_edge_exists(id_1, id_2, edge_type)

        if (!exists) {
            const result = await runCommand(
                `CREATE EDGE ${edge_type} FROM ${id_1} TO ${id_2}`
            )

            return result
        } else {
            throw new Error('Edgde already exists')
        }
    } catch (err) {
        throw new Error(`Failed to create edge: ${err.message}`)
    }
}

exports.delete_edge = async function (id_1, id_2, edge_type) {
    try {
        const exists = await check_if_edge_exists(id_1, id_2, edge_type)
        console.log(exists)
        console.log('from', id_1)
        console.log('to', id_2)

        if (exists) {
            const result = await runCommand(
                `DELETE EDGE FROM ${id_1} TO ${id_2} WHERE @class = "${edge_type}"`
            )
            console.log(result)

            return result
        } else {
            throw new Error('Edgde does not exists')
        }
    } catch (err) {
        throw new Error(`Failed to create edge: ${err.message}`)
    }
}
