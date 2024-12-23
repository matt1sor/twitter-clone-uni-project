
const OrientDBClient = require("orientjs").OrientDBClient;
 
let client;
let session;
 
const DB_NAME = 'testdb';
const USERNAME = process.env.USERNAME
const PASSWORD = process.env.PASSWORD

 
class Database {
 
  async init(){
    // console.log("init")
    await this.connect()
    await this.setupClasses()
    
  
  }
 
  async connect() {
  //  console.log("connect")
    client = await OrientDBClient.connect({
      host: "localhost",
      port: 2424,
    });
 
    const isDatabasePresent = await client.existsDatabase({
      name: DB_NAME,
      username: USERNAME, 
      password: PASSWORD

    });
 
    if (!isDatabasePresent) {
      await client.createDatabase({ name: DB_NAME, username: USERNAME, password: PASSWORD });

    }

    await this.createSession();
    
  }
 
  async createSession() {
    session = await client.session({ name: DB_NAME, username: USERNAME, password: PASSWORD });
    
  }
 
  async runQuery(...args) {
    const result = await session.query(...args).all();
 
    return result;
  }

  async setupClasses(){

    const existsUser = await this.runCommand("CREATE CLASS User IF NOT EXISTS EXTENDS V");
    const existsPost= await this.runCommand("CREATE CLASS Post IF NOT EXISTS EXTENDS V");

    if(existsUser.length === 1){
      const commandUser = ["CREATE PROPERTY User.username STRING","CREATE PROPERTY User.email STRING","CREATE PROPERTY User.password STRING","CREATE PROPERTY User.createdAt DATETIME",
        "CREATE INDEX User.username UNIQUE","CREATE INDEX User.email UNIQUE"];
      for (let i = 0; i < commandUser.length; i++) {
        await this.runCommand(commandUser[i])
      }
    }

    if(existsPost.length === 1){
      //ZDJECIA DO POSTOW
      const commandsPost = ["CREATE PROPERTY Post.content STRING","CREATE PROPERTY Posts.createdAt DATETIME","CREATE PROPERTY Posts.updatedAt DATETIME"];
      for (let i = 0; i < commandsPost.length; i++) {
        await this.runCommand(commandsPost[i])
      }
    }
    // const dwa =await this.runCommand("SELECT FROM (SELECT expand(classes) FROM metadata:schema) WHERE name = 'User'")
    // console.log(dwa[0].properties);
  
  }
 
  async runCommand(...args) {
    // console.log("dziala");
    const result = await session.command(...args).all();
    // console.log(result)
    return result;
  }

  async runCommandWithParams(query,parmeters) {
    const result = await session.command(query,parmeters).all();
    // console.log(result);

    return result;
  }
}
 
module.exports = new Database();
