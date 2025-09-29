require('dotenv').config();
const connectDB = require("./db/connect");
require('./config/redisClient.js');
const express = require('express');
const errorHandlerMiddleware = require('./middleware/error-handler');
const productController = require("./controllers/productController")
const userController = require("./controllers/userController");
const orderController = require("./controllers/orderController");

const app = express();
const PORT = process.env.PORT || 8000

app.use(express.static('public'))

app.use(express.json());
app.use('/api/products', productController);
app.use('/api/users', userController);
app.use('/api/orders', orderController);


app.use(errorHandlerMiddleware);



const start = async () => {
    try {
        console.log(process.env.MONGO_URI);

        await connectDB(process.env.MONGO_URI);

        app.listen(PORT, () => {
            console.log(`server is listening on port ${PORT}...`);
        });
    } catch (error) {
        console.log(error);
    }
};
start();
