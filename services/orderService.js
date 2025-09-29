const Order = require("../models/OrderModel");

class OrderService {
    constructor() {}

    async getAllOrders() {
        const order = await Order.getAllOrders();
        return order;
    }

    async getOneOrder(orderId) {
        const order = await Order.getOneOrder(orderId);
        if (!order) {
            throw new Error("Order not found");
        }
        return order;
    }

    async getMyOrders(orderId){
        const orders = await Order.findUsersOrders(orderId);
        return orders
    }

    async createOrder(orderData) {
        const totalPrice = orderData.orderItems.reduce((acc,item) => acc + item.price * item.qty, 0)
        orderData.totalPrice = totalPrice;

        const order = await Order.createNewOrder(orderData);
        return order;
    }

    async updateOrder(orderId, orderData) {
        const order = await Order.updateOrders(orderId, orderData);
        if (!order) {
            throw new Error("Order not found for update");
        }
        return order;
    }
    
    async deleteOrders(orderId) {
        const order = await Order.deleteOrder(orderId);
        if (!order) {
            throw new Error("Order not found for deletion");
        }
        return { message: "Order deleted successfully" };
    }


    // async createStripe(orderId, req){
    //     const order = await Order.getOneOrder(orderId);
    //     if(!order){
    //         throw new Error("Order not found");
            
    //     }
    //     const line_items = order.orderItems.map(item => {
    //         return {
    //             price_data: {
    //                 currency:"amd",
    //                 product_data: {
    //                 name:item.name,
    //             },

    //             unit_amount: item.price * 100,
    //             },
    //         quantity: item.qty
    //         }

    //     });
    //     const session = await stripe.checkout.sessions.create({
    //         payment_method_types: ["card"],
    //         line_items: line_items,
    //         mode:"payment",
    //         success_url: `${req.protocol}://${req.get("host")}/success?session_id={CHECKOUT_SESSION_ID}`,
    //         cancel_url: `${req.protocol}://${req.get("host")}/cancel`,
    //         metadata: {
    //             orderId:orderId
    //         }
    //     });
    //     return session;
    // }

}

module.exports = new OrderService();
