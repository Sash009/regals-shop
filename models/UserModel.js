const mongoose = require("mongoose");
const userSchema = require("../schemas/userSchema");
const User = mongoose.model("User", userSchema);

class UserActions {
    constructor() {}

    async getAllUsers() {
        try {
            const user = await User.find({});
            return user;
        } catch (error) {
            throw new Error("Could not fetch users from database");
        }
    }

    async getOneUser(userId) {
        try {
            const user = await User.findById(userId);
            return user;
        } catch (error) {
            throw new Error("Error finding user by ID in database");
        }
    }

    async findByEmail(email) {
        try {
            const user = await User.findOne({ email: email });
            return user;
        } catch (error) {
            throw new Error("Error findind user by email in database");
        }
    }

    async createUser(userData) {
        try {
            const user = await User.create(userData);
            return user;
        } catch (error) {
            throw new Error(
                "Could not create user in database: " + error.message
            );
        }
    }

    async updateUser(userId, userData) {
        try {
            const user = await User.findByIdAndUpdate(userId, userData, {
                new: true,
            });
            return user;
        } catch (error) {
            throw new Error(
                "Error updating user in database: " + error.message
            );
        }
    }
    async deleteUser(userId) {
        try {
            const user = await User.findByIdAndDelete(userId);
            return user;
        } catch (error) {
            throw new Error("Error deleting user from database");
        }
    }
}
module.exports = new UserActions();
