const app = require('./app')
const mongoose = require("mongoose");

require('dotenv').config();


mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("DB connected successfully...");
    app.listen(3000,()=>{
     console.log("The app is running in port 3000...")
    })
}).catch(()=>{
    console.log("DB not connected...");
    
})



