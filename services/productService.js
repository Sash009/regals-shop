const redisClient = require("../config/redisClient");
const Product = require("../models/ProductModels");

class ProdService {
    constructor() {}

    async getAllProducts(queryParams) {
        const cacheKey = `products: ${JSON.stringify(queryParams)}`;

        try {
            const cachedData = await redisClient.get(cacheKey);

            if (cachedData) {
                console.log("--- CACHE HIT --- Serving from Redis");
                return JSON.parse(cachedData);
            }

            console.log("--- CACHE MISS --- Fetching from MongoDB");
            const page = parseInt(queryParams.page) || 1;
            const limit = parseInt(queryParams.limit) || 10;
            const sort = queryParams.sort || "-createdAt";

            const filters = {};
            if (queryParams.search) {
                filters.$or = [
                    { name: { $regex: queryParams.search, $options: "i" } },
                    {
                        description: {
                            $regex: queryParams.search,
                            $options: "i",
                        },
                    },
                ];
            }
            if (queryParams.category) {
                filters.category = queryParams.category;
            }
            if (queryParams.price) {
                const operatorMap = {
                    ">": "$gt",
                    ">=": "$gte",
                    "=": "$eq",
                    "<": "$lt",
                    "<=": "$lte",
                };
                const regEx = /\b(<|>|>=|=|<|<=)\b/g;
                let priceFilterStr = JSON.stringify(queryParams.price);
                priceFilterStr = priceFilterStr.replace(
                    regEx,
                    (match) => `$${operatorMap[match]}`
                );
                filters.price = JSON.parse(priceFilterStr);
            }
            const { products, total } = await Product.getAllProd({
                page,
                limit,
                sort,
                filters,
            });
            const pages = Math.ceil(total / limit);

            const result = {
                products,
                totalItems: total,
                currentPage: page,
                totalPages: pages,
            };

            await redisClient.setEx(cacheKey, 600, JSON.stringify(result));

            return result;
        } catch (error) {
            console.error("Error in getAllProducts:", error);

            throw new Error("Error fetching products");
        }
    }

    async getProductById(productId) {
        const products = await Product.getById(productId);
        return products;
    }

    async createNewProduct(productData) {
        const newProduct = await Product.createNewProd(productData);
        console.log("--- CACHE CLEARED --- due to new product");
        await this.clearProductsCache();
        return newProduct;
    }

    async updateProduct(productId, productData) {
        const updProd = await Product.updateById(productId, productData);
        if (!updProd) {
            throw new Error("Product not found for update");
        }
        console.log("--- CACHE CLEARED --- due to product update");

        await this.clearProductsCache();
        return updProd;
    }

    async deleteProduct(productId) {
        const delProd = await Product.deleteProduct(productId);
        if (!delProd) {
            throw new Error("Procduct not found for deletion");
        }
        console.log("--- CACHE CLEARED --- due to product deletion");
        await this.clearProductsCache();
        return { message: "Product deleted successfully" };
    }

    async clearProductsCache() {
        try {
            const keys = await redisClient.keys("products:*");
            if (keys.length > 0) {
                await redisClient.del(keys);
            }
        } catch (error) {
            console.log("Error clearning products cache: ", error);
        }
    }
}

module.exports = new ProdService();
