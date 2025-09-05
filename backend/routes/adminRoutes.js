const express = require("express")
const {signup} = require('../controllers/adminController')

const router = express.Router();

router.post("/signup", signup);
// router.post("/login", login);

module.exports = router;  