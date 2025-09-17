const User = require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const utils = {
    generateToken : (userId) => {
        return jwt.sign({userId},process.env.jwtSecret);
    }
}

const userController = {
    register : async function(req,res){
        try {
            
            const {email,username,password,profileImg} = req.body;
            
            if(!email || !username || !password ){
              return res.status(400).json({message : "All fields are required..."})
            }

            if(password.length<6){
               return res.status(400).json({message : "Password should contain 6 characters atleast..."})
            }

            if(username.length<3){
               return res.status(400).json({message : "Username should contain 3 characters atleast..."})
            }



            const existingEmail = await User.findOne({email});
            if(existingEmail){
               return res.status(400).json({message : "Email already exists..."});
            }
            const existingUsername = await User.findOne({username});
            if(existingUsername){
               return res.status(400).json({message : "Username already exists..."});
            }
            const newUser = new User({email,username,password});


            await newUser.save();

            const token = utils.generateToken(newUser._id)
            
            res.status(201).json({token,newUser});
        } catch (error) {
            
        }
    },
    login : async function(req,res){
        try {
            const { email, password } = req.body;
            const user = await User.findOne({email});
            
            if(!user){
                return res.status(400).json({message : "Invalid Email Credentials..."});
            }

            const isPasswordcorrect = await user.comparePassword(password)
            if(!isPasswordcorrect){
                return res.status(400).json({message : "Invalid password Credentials..."});
            }

            const token = utils.generateToken(user._id)
            
            res.status(201).json({token,user});
        } catch (error) {
            
        }
    }
}

module.exports = userController;