
const OrientDBClient = require("orientjs").OrientDBClient;
 
let client;
let session;
 
const DB_NAME = 'testdb';
const USERNAME = process.env.USERNAME
const PASSWORD = process.env.PASSWORD

 
class Database {
 
  async init(){
    await this.connect()
  
  }
 
  async connect() {
    // console.log("connect")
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
 
  async runCommand(...args) {
    // console.log("dziala");
    const result = await session.command(...args).all();
 
    return console.log(result);
  }

  async runCommandWithParams(query,parmeters) {
    const result = await session.command(query,parmeters).all();
 
    return console.log(result);
  }
}
 
module.exports = new Database();
