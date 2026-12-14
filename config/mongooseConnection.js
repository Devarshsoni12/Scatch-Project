const mongoose = require("mongoose");
const config = require("config");
const dbgr = require("debug")("development:mongoose");
// $env:DEBUG="development:mongoose"------------------------- This line is written in powershell to use the debug package.

mongoose
.connect(`${config.get("MONGODB_URI")}/scatchproject`)
.then((req)=>{
    dbgr("connected");
})
.catch((err)=>{
    dbgr(err);
})

module.exports = mongoose.connection;