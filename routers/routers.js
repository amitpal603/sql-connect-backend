const express = require("express");
const router = express.Router();
const userController = require("../controllers/product");

router.get("/get", userController.getUsers);
router.post("/post", userController.createUser);

module.exports = router;
