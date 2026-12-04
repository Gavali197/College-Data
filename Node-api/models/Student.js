const mongo = require("mongoose");

const studentSchema = new mongo.Schema({
    name:{
        type : String,
    },
    std:{
        type: String
    },
    email:{
        type : String
    },
    password:{
        type: String
    },
    branch:{
        type: String,
        enum: ["ICT", "IT", "Cyber"],
        default: "Cyber"
    }
})

module.exports = mongo.model("StudentInfo", studentSchema);