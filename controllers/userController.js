const express = require("express");
const router = express.Router();
const userService = require("../services/userService");
const expressAsyncHandler = require("express-async-handler");
const { protect, admin } = require("../middleware/auth");

router.get(
    "/get-all",
    protect,
    admin,
    expressAsyncHandler(async (req, res) => {
        const users = await userService.getUsers();
        res.json(users);
    })
);

router.get(
    "/get-one/:id",
    protect,
    admin,
    expressAsyncHandler(async (req, res) => {
        const userId = req.params.id;
        const user = await userService.getUserById(userId);
        res.json(user);
    })
);

router.post(
    "/create-user",
    expressAsyncHandler(async (req, res) => {
        const userData = req.body;
        const user = await userService.createNewUser(userData);
        res.status(201).json(user);
    })
);

router.post(
    "/login",
    expressAsyncHandler(async (req, res) => {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400);
            throw new Error("Please enter your email address and password");
        }
        const data = await userService.loginUser(email, password);
        res.json(data);
    })
);

router.put(
    "/update-user/:id",
    protect,
    admin,
    expressAsyncHandler(async (req, res) => {
        const userData = req.body;
        const userId = req.params.id;
        const user = await userService.updateUser(userId, userData);
        res.json(user);
    })
);

router.delete(
    "/delete-user/:id",
    protect,
    admin,
    expressAsyncHandler(async (req, res) => {
        const userId = req.params.id;
        const user = await userService.deleteUser(userId);
        res.json(user);
    })
);

module.exports = router;
