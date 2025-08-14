   //  const express=require('express')
   //   const app=express();
   //   const port=8000;
   //   const UserRoute=require('./Routes/UserRoutes')
   //   const connectDB=require('./config/db')
   //   const dotenv=require('dotenv')

   //   dotenv.config();
   //   connectDB();

   //   app.use(express.json());
   //   app.use('/users',UserRoute);

   //   app.listen(port,()=>{
   //      console.log("Server is running at", port);
   //   })


   //server.js

const express=require('express');
const port=3000;
const app=express();
// const userRoute=require('./routes/userRoute');
const connectDB= require('./config/db');
const dotenv=require('dotenv')
const authRoute= require('./Routes/authRoutes');
const cors=require('cors');

dotenv.config();
connectDB();

app.use(cors());
app.use(express.json())//

//Route calling
// app.use('/users',userRoute);
app.use('/',authRoute);


//server creation
app.listen(port,()=>{
    console.log("server is runnning at",port);
    
})