import express from 'express'
import productController from '../controllers/productController.js';

const productRoute = express.Router();

productRoute.get("/products", productController.allProducts);

productRoute.post("/addproduct", productController.addProduct);

export default productRoute;