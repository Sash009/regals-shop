const mongoose = require("mongoose");
const orderSchema = require("../schemas/orderSchema");
const Order = mongoose.model("Order", orderSchema);

class OrderActions {
    constructor() {}

    async getAllOrders() {
        try {
            const orders = await Order.find({}).populate("user", "id name");
            return orders;
        } catch (error) {
            throw new Error("Could not fetch orders from database");
        }
    }
    
    async findUsersOrders(userId) {
        try {
            const orders = await Order.find({ user: userId });
            return orders;
        } catch (error) {
            throw new Error(
                "Could not fetch user's orders from database: " + error.message
            );
        }
    }

    async getOneOrder(orderId) {
        try {
            const order = await Order.findById(orderId)
                .populate("user", "name email")
                .populate("orderItems.product", "name price");
            return order;
        } catch (error) {
            throw new Error("Error finding order by ID in database");
        }
    }

    async createNewOrder(orderData) {
        try {
            const order = await Order.create(orderData);
            return order;
        } catch (error) {
            throw new Error(
                "Could not create product in database: " + error.message
            );
        }
    }

    async updateOrders(orderId, orderData) {
        try {
            const order = await Order.findByIdAndUpdate(orderId, orderData, {
                new: true,
            });
            return order;
        } catch (error) {
            throw new Error(
                "Could not update product in database: " + error.message
            );
        }
    }

    async deleteOrder(orderId) {
        try {
            const order = await Order.findByIdAndDelete(orderId);
            return order;
        } catch (error) {
            throw new Error("Could not update delete in database");
        }
    }
}

module.exports = new OrderActions();
