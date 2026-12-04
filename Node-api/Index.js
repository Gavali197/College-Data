const express = require("express");
const dbConnect = require("./db");
const app = express();

dbConnect();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.listen(3001, ()=>{
    console.log("server running on 3001");
})