const { runCommand, runCommandWithParams } = require("../db_connect");

exports.create_user = async function (firstName, lastName, password,username) {

    const query = 'CREATE VERTEX SET firstName = :firstName, lastName = :lastName, password = :password, username = :username'
    //'CREATE VERTEX USER SET firstName = :firstName, lastName = :lastName, password = :password, username = :username'
    // CREATE VERTEX
    // SET 
    // firstName = 'Mateusz',
    // lastName = 'Depka'

    const parmeters={
        firstName: firstName,
        lastName: lastName,
        password: password,
        username: username
    }

    try{
        new_user = await runCommandWithParams(query,{params: {...parmeters}}).then((result)=>{
            return console.log(result);
        }).catch((err)=>{
            console.log(err);
        })

    }catch(err){
        console.log(err);

    }

    console.log(new_user);


}