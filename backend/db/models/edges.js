const { runCommand } = require('../db_connect')

async function check_if_edge_exists(id_1, id_2, edge_type) {
    const result = await runCommand(
        `SELECT * FROM ${edge_type} WHERE out =${id_1} AND in = ${id_2}`
    )

    return result.length > 0
}

exports.create_edge = async function (id_1, id_2, edge_type) {
    try {
        const exists = await check_if_edge_exists(id_1, id_2, edge_type)
        // const exists_reverse = check_if_edge_exists(id_2, id_1, edge_type)

        if (!exists) {
            const result = await runCommand(
                s`CREATE EDGE ${edge_type} FROM ${id_1} TO ${id_2}`
            )

            return result
        } else {
            throw new Error('Edgde already exists')
        }
    } catch (err) {
        throw new Error(`Failed to create edge: ${err.message}`)
    }
}

// exports.edge_post_to_user = async function (post_id,username,edge_type) {
//     try{
//         //check if exists

//         user = await get_user_id(username).then((result)=>{
//             if(!result.success){
//              return{message: result.message, success: result.success};
//             }
//             return result.id

//         }).catch((err)=>{
//             return{ message: "Error", err: err};
//         })
//         //???? czy wywali error?
//         // const cluster_id = post[0]["@rid"].cluster
//         // const position_id = post[0]["@rid"].position
//         // const post_id = `#${cluster_id}:${position_id}`

//         runCommand(`CREATE EDGE ${edge_type} FROM ${post_id} TO ${user}`)

//     }catch(err){
//         return { message: err, success: false };
//     }
// }

// exports.edto_uge_user_ser= async function (user,muted_user,edge_type) {
//     try{

//         //check if exists

//         user = await get_user_id(user).then((result)=>{
//             if(!result.success){
//              return{message: result.message, success: result.success};
//             }
//             return result.id

//         }).catch((err)=>{
//             return{ message: "Error", err: err};
//         })

//         muted_user = await get_user_id(muted_user).then((result)=>{
//             if(!result.success){
//              return{message: result.message, success: result.success};
//             }
//             return result.id

//         }).catch((err)=>{
//             return{ message: "Error", err: err};
//         })

//         runCommand(`CREATE EDGE ${edge_type} FROM ${user} TO ${muted_user}`)
//         return {success:true}

//     }catch(err){
//         return { message: err, success: false };
//     }

// }
