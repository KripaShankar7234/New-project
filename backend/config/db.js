// const mongoose=require('mongoose');

// const connectDB=async()=>{
//     try{
//        await mongoose.connect(process.env.MONGO_URI);
//        console.log("MongoDB is connected successfully") 
//     }
//     catch{
//         console.error("MongoDb connection failed",error.message);
//         process.exit(1);
//        //// log, error, info,warn,succesfully, time
//     }

//     };
//     module.exports=connectDB;



//db.js
const mongoose=require('mongoose');

const connectDB= async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB is connected successfullyy");
            
    }
    catch(error){
        console.error("MongoDB connection failed", error.message);
        process.exit(1);
        // log, error, info, warn, time
    }
};
module.exports=connectDB;

    