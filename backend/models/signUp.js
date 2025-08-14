//signUp.js

const mongoose =  require('mongoose');

const signUpSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is requried"],
    },

    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
    },
    password:{
        type:String,
        required:[true,"Password is required"]
    },
},{
    timestamps:true
});

module.exports=mongoose.model('signUp',signUpSchema);