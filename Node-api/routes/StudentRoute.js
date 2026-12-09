const express = require("express");
const router = express.Router();

const {
    Register,
    login,
    logout
} = require("../controllers/StudentController");

router.get("/register", (req, res) => res.render("register"));
router.post("/register", Register);

router.get("/", (req, res) => res.render("Login"));
router.post("/", login);

router.get("/dashboard", async (req, res) => {

    if (!req.session.student) {
        return res.redirect("/");
    }

    try {
        // Fetch categories
        const response = await fetch(
            "http://localhost:3001/get_items.php"
        );
        const dropbox = await response.json();
        
        const category_id = req.query.category;
        let products = [];
        if (category_id) {
            const result = await fetch(
                `http://localhost:3001/get_products.php?id=${encodeURIComponent(category_id)}`
            );
            products = await result.json();
        }

        // Send data to EJS
        res.render("dashboard", {
            student: req.session.student,
            dropbox,
            products,
            selectedCategory: category_id || ""
        });

    } catch (err) {
        console.log(err);
        res.status(500).send("Data fetching failed");
    }
});

router.get("/logout", logout);

module.exports = router;
