const express = require("express")
const router = express.Router();
const ownerModel = require("../models/ownerModel.js");

if(process.env.NODE_ENV === "development"){
    router.post("/create",async (req,res)=>{
        let owners = await ownerModel.find();
        if(owners.length > 0){
            return res.status(504).send("U don't hve permission to create a new owner")
        }

        let {fullName,email,password} = req.body;
        let createdOwner = await ownerModel.insertOne({
            fullName,
            email,
            password
        })
        res.status(201).send(createdOwner);
    })
}

router.get("/admin",(req,res)=>{
    let success = req.flash("success");
    res.render("createProducts",{success});
})

module.exports = router;