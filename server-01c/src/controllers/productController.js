import Product from "../models/Product.js";

const productController = {
    allProducts : async(req, res) => {
        try{
            if(req.query.id){
            const products = await Product.find({_id : req.query.id});
            res.send(products); 
            }
            else {
                const products = await Product.find();
            res.send(products); 
            }
        }
        catch(err){
            console.log(err);
            res.send(err);
        }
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
    },


    productDetail : async(req, res) => {
        try{
            const products = await Product.find({_id : req.params.id});
            res.send(products);
        }
        catch(err){
            console.log(err);
        }
    }



}

export default productController;