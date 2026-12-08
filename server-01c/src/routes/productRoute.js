import express from 'express'
import productController from '../controllers/productController.js';
import salaryLogic from '../middewares/authMiddleware.js';

const productRoute = express.Router();

productRoute.get("/products", salaryLogic, productController.allProducts);

productRoute.post("/addproduct", productController.addProduct);

productRoute.get("/products/:id", salaryLogic, productController.productDetail);

export default productRoute;