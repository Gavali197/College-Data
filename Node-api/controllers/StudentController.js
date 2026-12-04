const student = require("../models/Student");
const bcrypt = require("bcrypt");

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

        return res.redirect("/login")
    } catch (err) {
        next(err)
    }
}

exports.login = async(req, res, next) =>{
    try{
        const{email, password} = req.body;

        const isExited = await student.findOne({email});

        if(!isExited){
            return res.status(400).send("email is not exited required register")
        }
        const checkPass = await bcrypt.compare(password, isExited.password);
        if(!check){
            return res.status(400).send("password does not match");
        }
        return res.redirect("/dashboard");
    }catch(err){
        next(err)
    }
}