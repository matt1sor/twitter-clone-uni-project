const { authenticate, use } = require('passport')
const { get_user } = require('../db/models/user')
const bcrypt = require("bcrypt")
const passportLocal = require("passport-local");


function initialize(passport){

    const authenticateUser = async (username,password,done)=>{


        const user = await get_user(username)
        console.log(user);
        if(!user.success){
            return done(null,false,{message: user.message})
        }
        try{    
            
            if(await bcrypt.compare(password,user.body.password)){
                
                return done(null,user.body)
            }else{
                
                return done(null, false, {message:"Password Incorrect"})
            }

        }catch(err){
            return done(err)

        }

    }

    // passport.use(new LocalStrategy({usernameField: "username"},authenticateUser))
    passport.use(new passportLocal.Strategy(authenticateUser));

    passport.serializeUser((user, done) => done(null, user.username));

    passport.deserielizeUser(async (username,done)=>{
        const user = await get_user(username)
        try{

        }catch{
            
        }

    });

}

module.exports = initialize;