const student = require("../models/Student");
const bcrypt = require("bcrypt");
const session = require("express-session")

exports.Register = async (req, res, next) => {
    try {
        const { name, std, email, password, branch } = req.body;
        const isAvaliable = await student.findOne({ email })

        if (isAvaliable) {
            return res.status(400).send("email all ready exist");
        }
        const hashed = await bcrypt.hash(password, 10);
        const post = await student.create({ name, std, email, password: hashed, branch })

        if (!post) {
            return res.status(500).send("failed to post data")
        }

        return res.redirect("/")
    } catch (err) {
        next(err)
    }
}

exports.login = async(req, res, next) =>{
    try{
        const{email, password} = req.body;

        const isExited = await student.findOne({email});

        if(!isExited){
            return res.status(400).send("invalid email")
        }
        const checkPass = await bcrypt.compare(password, isExited.password);
        if(!checkPass){
            return res.status(400).send("password does not match");
        }
        req.session.student = {id: isExited.id, name: isExited.name, email: isExited.email};
        return res.redirect("/dashboard");
    }catch(err){
        next(err)
    }
}

exports.logout = (req, res, next)=>{
    try{
        req.session.destroy((err)=>{
            if(err) return res.send("logout failed");

            res.clearCookie("connect.sid");
            res.redirect("/");
        })
    }catch(err){
        next(err)
    }
}