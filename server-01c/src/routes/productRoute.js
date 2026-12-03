import express from 'express'
import productController from '../controllers/productController.js';

const productRoute = express.Router();

productRoute.get("/products", productController.allProducts);

productRoute.post("/addproduct", productController.addProduct);

productRoute.get("/products/:id", productController.productDetail);

export default productRoute;