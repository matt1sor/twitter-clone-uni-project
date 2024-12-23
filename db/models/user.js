const { runCommand, runCommandWithParams } = require("../db_connect");

exports.create_user = async function (username, mail, password) {

    const query = 'INSERT INTO User SET username = :username, email = :email, password = :password, createdAt = :createdAt;'
  
    const parmeters={
        username: username,
        email: mail,
        password: password,
        createdAt: new Date()
    }

    try{
        new_user = await runCommandWithParams(query,{params: {...parmeters}})
        .then((result)=>{
            return {Created_user:result[0].username, success:true};
        }).catch((err)=>{

            return {message: "User already exists", success:false, error:err}
            // if (err.message.includes("User.username")){
            //     return {err_message:"Username already exists in database!", Success: false};
            // }else{
            //     return {err_message:"Email already exists in database!", Success: false};
            // }
        })

    }catch(err){
        return { message: err, isSuccessful: false };
    }
    return new_user;
}

exports.get_user = async function(username){
    console.log(`SELECT * FROM User WHERE username = '${username}';`);
    try{
        user = await runCommand(`SELECT * FROM User WHERE username = '${username}';`).then((result)=>{
            if(result[0].username == username){
                return {user: result[0],sucess:true};
            }
            return {message: "User not found",success:false}
            
        }).catch((err)=>{
            return {message: "User not found",success:false,error:err}
        })
    }catch(err){
        return  {message: err, isSuccessful: false };
    }
    return user;
    // console.log(user);
}
