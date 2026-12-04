const express = require("express");
const dbConnect = require("./db");
const app = express();
const router = require("./routes/StudentRoute")
const session = require("express-session");
dbConnect();

app.set("view engine", "ejs");
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use(session({
    secret:"hello123",
    resave: false,
    saveUninitialized: true
}));

app.use("/", router);
app.listen(3001, ()=>{
    console.log("server running on 3001");
})