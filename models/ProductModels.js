const mongoose = require("mongoose");
const productSchema = require("../schemas/productSchema");
const Product = mongoose.model("Product", productSchema);

class ProductActions {
    constructor() {}

    async getAllProd({ page, limit, sort, filters }) {

        try {
            const skip = (page - 1) * limit;

            let query = Product.find(filters);

            if(sort){
                const sortBy = sort.split(',').join(' ');
                query = query.sort(sortBy)
            }
            else{
                query = query.sort(' -createdAt');
            }

            const total = await Product.countDocuments(filters);


            const products = await query.skip(skip).limit(limit);

            return { products, total };

        } catch (error) {
            throw new Error("Could not fetch products from database");
        }
    }
    
        async getById(updateData) {
           
            try {
                const product = await Product.findById(updateData);
                return product;
            
            } catch (error) {
                throw new Error("Error finding product by ID in database");
            }
        }

    async createNewProd(productId) {
        
        try {
            const newProduct = await Product.create(productId);
            return newProduct;

        } catch (error) {
            throw new Error(
                "Could not create product in database: " + error.message
            );
        }
    }

    async updateById(productId, productData) {
      
        try {
            const updProduct = await Product.findByIdAndUpdate(
                productId,
                productData,
                { new: true }
            );
            return updProduct;
        
        } catch (error) {
            throw new Error(
                "Error updating product in database: " + error.message
            );
        }
    }

    async deleteProduct(productId) {
        try {
        
            const delProd = await Product.findByIdAndDelete(productId);
            return delProd;
        
        } catch (error) {
            throw new Error("Error deleting product from database");
        }
    }
}

module.exports = new ProductActions();
