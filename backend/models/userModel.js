const mongoose=require('mongoose');

const UserSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
    },

        email:{
            type:String,
            required:[true,"Emai is required"],
            unique:true,
        },
        age:{
            type:Number,
            default:18,
        },
},
{
    timestamps:true
}
);
module.exports=mongoose.model('User',UserSchema);