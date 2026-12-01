import Product from "../models/Product.js";

const productController = {
    allProducts : (req, res) => {
        res.send("Products");
    },

    addProduct : async(req, res) => {
        try {
            console.log(req.body);
            const { name, price, quantity } = req.body;
            await Product.insertOne({
                product_name : name,
                product_price : price,
                product_qty : quantity
            });

            res.send({message : "Product Inserted Successfully"});
        }
        catch(err){
            console.log(err);
        }
    }
}

export default productController;