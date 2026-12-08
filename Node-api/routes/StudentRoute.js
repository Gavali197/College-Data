const express = require("express");
const router = express.Router();

const { Register, login, logout } = require("../controllers/StudentController")

router.get("/register", (req, res) => res.render("register"))
router.post("/register", Register)
router.get("/", (req, res) => res.render("Login"))
router.post("/", login)


router.get("/dashboard", async (req, res) => {
    if (!req.session.student) {
        return res.redirect("/");
    }

    try {
        const response = await fetch("http://localhost:3001/get_items.php");
        const dropbox = await response.json();
        res.render("dashboard", {
            student: req.session.student,
            dropbox: dropbox
        });
    } catch (err) {
        console.log(err);
        res.status(500).send("data fetching failed");
    }

})

router.get("/logout", logout);

module.exports = router;