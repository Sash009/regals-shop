const express = require("express");
const router = express.Router();
const orderService = require("../services/orderService");
const expressAsyncHandler = require("express-async-handler");

const { protect, admin } = require("../middleware/auth");

router.get(
    "/get-all",
    protect,
    admin,
    expressAsyncHandler(async (req, res) => {
        const orders = await orderService.getAllOrders();
        res.json(orders);
    })
);

router.get(
    "/get-one/:id",
    protect, 
    expressAsyncHandler(async (req, res) => {
        const orderId = req.params.id;
        const order = await orderService.getOneOrder(orderId);

        
        if (!order) {
            res.status(404); 
            throw new Error('Order not found');
        }

        if (order.user && (order.user._id.toString() !== req.user._id.toString()) && req.user.role !== "admin") {
            res.status(403); 
            throw new Error("Not authorized to view this order");
        }
        res.json(order);
    })
);

router.get(
    "/my-orders",
    protect,
    expressAsyncHandler(async (req, res) => {
        const orders = await orderService.getMyOrders(req.user._id);
        res.json(orders);
    })
);

router.post(
    "/create-order",
    protect,
    expressAsyncHandler(async (req, res) => {
        const { orderItems, shippingAddress } = req.body;

        const orderData = {
            orderItems,
            shippingAddress,
            user: req.user._id,
        };
        const createdOrder = await orderService.createOrder(orderData);

        res.status(201).json(createdOrder);
    })
);

router.put(
    "/update-order/:id/deliver",
    protect,
    admin,
    expressAsyncHandler(async (req, res) => {
        const order = req.params.id;
        const updatedOrder = await orderService.updateOrder(order, {
            isDelivered: true,
            deliveredAt: Date.now(),
        });
        res.json(updatedOrder);
    })
);

router.delete(
    "/delete-order/:id",
    protect,
    admin,
    expressAsyncHandler(async (req, res) => {
        const order = req.params.id;
        const deletedOrder = await orderService.deleteOrders(order);
        res.json(deletedOrder);
    })
);

// router.post(
//     "/stripe/:id/pay",
//     protect,
//     expressAsyncHandler(async (req, res) => {
//         const orderId = req.params.id;

//         const order = await orderService.getOneOrder(orderId);
//         if (order.user._id.toString() !== req.user._id.toString()) {
//             res.status(403);
//             throw new Error("You can only pay for your own orders.");
//         }
//         const session = await orderService.createStripe(orderId, req);
//         res.json({ url: session.url });
//     })
// );

module.exports = router;
