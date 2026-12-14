const express = require("express")
const router = express.Router();
const upload = require("../config/multerConfig.js");
const productModel = require("../models/productModel.js")

router.post("/create",upload.single("image"),async (req,res)=>{
    try{
        let {name,price,discount,bgColor,panelColor,textColor} = req.body;
        let product = await productModel.insertOne({
            image: req.file.buffer,
            name,
            price,
            discount,
            bgColor,
            panelColor,
            textColor
        })
        req.flash("success","Product created succesfully");
        res.redirect("/owners/admin");
    }catch(err){
        console.log(err.message," Error in productsRouter-me");
    }

})

module.exports = router;