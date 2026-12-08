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
    saveUninitialized: false, 
    cookie: {
        maxAge: 1000 * 60 * 60 * 24, // 1 day
        httpOnly: true,
        secure: false
    }
}));

app.use("/", router);
app.listen(3002, ()=>{
    console.log("server running on 3002");
})