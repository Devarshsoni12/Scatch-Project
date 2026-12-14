const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const {generateToken} = require("../utils/generateToken.js")

module.exports.registerUser = async(req,res)=>{
    try{
        let {fullName,email,password} = req.body;
        let user = await userModel.findOne({email});
        if(user){
            req.flash("error","U already have account.Please login in regiterUser-me");
            return res.redirect("/");
        }

        bcrypt.genSalt(10,(err,salt)=>{
            bcrypt.hash(password,salt,async (err,hash)=>{
                if(err){
                    return res.send(err.message)
                }else{
                    let user = await userModel.insertOne({
                        fullName,
                        email,
                        password: hash
                    })
                    let success = req.flash("success");
                    let token = generateToken(user);
                    res.cookie("token",token);
                    res.render("shop",{products:0,success});
                }
            })
        })
    }catch(err){
        res.send(err.message);
    }
}

module.exports.loginUser = async(req,res)=>{
    try{
        let {email,password} = req.body;
        let user = await userModel.findOne({email});
        if(!user){
            req.flash("error","Email or Password incorrect. wrong email entered(check in database)-me");
            return res.redirect("/");
        }
        
        bcrypt.compare(password,user.password,(err,result)=>{
            if(result){
                let token = generateToken(user);
                res.cookie("token",token);
                res.redirect("/shop");
            } else {
                req.flash("error","Email or Password incorrect.wrong password entered(check in database)-me");
                return res.redirect("/");
            }
        })
    }catch(err){
        res.send(err.message);
    }
}

module.exports.logOut = async(req,res)=>{
    res.cookie("token","");
    res.redirect("/");
}