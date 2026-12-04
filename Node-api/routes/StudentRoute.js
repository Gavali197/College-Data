const express = require("express");
const router = express.Router();

const {Register, login} = require("../controllers/StudentController")

router.get("/register", (req, res)=> res.render("register"))
router.post("/register", Register)
router.get("/", (req, res)=> res.render("Login"))
router.post("/", login)
router.get("/dashboard", (req, res)=> res.render("dashboard"))
// router.post("/dashboard
module.exports = router;