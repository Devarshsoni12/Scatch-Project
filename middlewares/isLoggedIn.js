const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

module.exports = async function (req,res,next){
    if(!req.cookies.token){
        req.flash("error","U need to login first. Cookies(Token) not found-me");
        return res.redirect("/");
    } 

    try{
        let decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY);
        let user = await userModel.findOne({email: decoded.email}).select("-password");

        req.user = user;
        next();
    } catch(err){
        req.flash("error","Something went wrong in isLoggedIn-me");
        res.redirect("/");
    }
};