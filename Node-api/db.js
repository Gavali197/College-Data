const mongo = require("mongoose");

const dbConnect = async()=>{
    const connect = await mongo.connect("mongodb://localhost:27017/ICT3A");
    if(!connect){
        console.log("failed to connected to server");
    }

    console.log("connection successfully with database");
}

module.exports = dbConnect; 