const express = require("express");
const router = express.Router();
const isLoggedIn = require("../middlewares/isLoggedIn");
const productModel = require("../models/productModel");
const userModel = require("../models/userModel");

router.get("/",(req,res)=>{
    let error = req.flash("error");
    res.render("index",{error, loggedIn: false});
})

router.get("/shop",isLoggedIn,async (req,res)=>{
    let products = await productModel.find();
    let success = req.flash("success");
    res.render("shop",{products,success});
})

router.get("/cart",isLoggedIn,async (req,res)=>{
    let user = await userModel.findOne({email: req.user.email}).populate("cart");
    res.render("cart",{user});
})

router.get("/addToCart/:id",isLoggedIn,async (req,res)=>{
    let user = await userModel.findOne({email: req.user.email})
    user.cart.push(req.params.id);
    await user.save();
    req.flash("success","Added to Cart");
    res.redirect("/shop");
})

router.get("/logout",isLoggedIn,(req,res)=>{
    res.render("shop");
})

module.exports = router;