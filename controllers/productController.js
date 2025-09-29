const express = require("express");
const router = express.Router();
const productService = require("../services/productService");
const expressAsyncHandler = require("express-async-handler");
const { protect, admin } = require("../middleware/auth");



router.get(
    "/get-all",
    expressAsyncHandler(async (req, res) => {

        const products = await productService.getAllProducts(req.query);
        res.json(products);
    })
);

router.get(
    "/get-one/:id",
    expressAsyncHandler(async (req, res) => {
        const oneProduct = req.params.id;

        const produts = await productService.getProductById(oneProduct);
        res.json(produts);
    })
);
 
router.post(
    "/create-prod",  protect, admin,
    expressAsyncHandler(async (req, res) => {
        const productData = req.body;
        const products = await productService.createNewProduct(productData);
        res.status(201).json(products);
    })
);

router.put(
    "/upd-product/:id",  protect, admin,
    expressAsyncHandler(async (req, res) => {
        const updproduct = req.params.id;
        const productData = req.body;

        const product = await productService.updateProduct(
            updproduct,
            productData
        );
        res.json(product);
    })
);

router.delete(
    "/del-prod/:id",  protect, admin,
    expressAsyncHandler(async (req, res) => {
        const delProd = req.params.id;

        const product = await productService.deleteProduct(delProd);
        res.json(product);
    })
);

module.exports = router;
