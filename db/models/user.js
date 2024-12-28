const { runCommand, runCommandWithParams } = require("../db_connect");

exports.create_user = async function (username, email, password) {

    const query = 'INSERT INTO User SET username = :username, email = :email, password = :password, createdAt = :createdAt;'
  
    const parmeters={
        username: username,
        email: email,
        password: password,
        createdAt: new Date()
    }

    try{
        new_user = await runCommandWithParams(query,{params: {...parmeters}})
        .then((result)=>{
            return {created_user:result[0], success:true};
        }).catch((err)=>{

            return {message: "User already exists", success:false, error:err};
        })

    }catch(err){
        return { message: err, success: false };
    }
    return new_user;
}

exports.get_user = async function(username){
    try{
        user = await runCommand(`SELECT * FROM User WHERE username = '${username}';`).then((result)=>{
            if(result[0].username == username){
                return {body: result[0],success:true};
            }
            return {message: "User not found", success:false}
            
        }).catch((err)=>{
            return {message: "User not found", success:false, error:err}
        })
    }catch(err){
        return  {message: err, success: false };
    }
    return user;
}
