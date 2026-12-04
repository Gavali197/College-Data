const express = require("express");
const router = express.Router();

const {Register, login} = require("../controllers/StudentController")

router.get("/register", (res, req)=> res.render("register"))
router.post("/register", Register)

module.exports = router;