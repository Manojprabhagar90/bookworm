const mongoose = require("mongoose");
const bcrypt = require("bcryptjs")

const userSchema = mongoose.Schema({
    username : String,
    email : String,
    password : String,
    profileImg : String
});

userSchema.pre("save",async function(next){
    this.password = await bcrypt.hash(this.password,10);
    next();
});

userSchema.methods.comparePassword = async function(userpassword){
    return await bcrypt.compare(userpassword,this.password);
}

module.exports = mongoose.model("user",userSchema);