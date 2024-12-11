const DB = require("./db/db_connect");
require('dotenv').config();
// const PORT = process.env.PORT


const express = require("express");
// const app = express();



async function startup() {
  const query = 'CREATE VERTEX SET firstName = :firstName, lastName = :lastName, password = :password, username = :username'

const parmeters={
        firstName: "Mati",
        lastName: "Depka",
        password: "awada123",
        username: "matt1sor"
    }
    await DB.init();
    // await DB.runCommand("CREATE VERTEX SET firstName ='AWdaw', lastName ='wawdaw'")  
    await DB.runCommandWithParams(query,{params: {...parmeters}})  
}

  startup();
  