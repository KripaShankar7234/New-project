// //authController.js

// const signUp=require('../models/signUp');


// const signupUser=async(req,res)=>{
//     try{
//         const {name,email,password}=req.body;
//         if(!name||!email||!password){
//             return res.status(400).json({message:"All fields are required"})
//         }

//         const existingUser=await signUp.find({email});
//         if(existingUser.toString())
//         {
//             return res.status(400).json({message:"Email already registered"});
//         }

//         const newUser=await signUp.create({name, email, password});
//         res.status(200).json({message:"SignUp Successfull",user:newUser});
//     }
//     catch(error)
//     {
//         res.status(500).json({message:"Server error",error:error.message});
//     }
// }
// //  login 

// const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
    
    
//     if (!email || !password) {
  
//       return res.status(400).json({ message: "Email and password are required" });
//     }
    
//     const user = await signupModel.findOne({ email });
//     if (!user) {
//       return res.status(401).json({ message: "Invalid users" });}

//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const token = jwt.sign(
//       { userId: user._id, email: user.email },
//       process.env.JWT_SECRET, 
//       { expiresIn: '1h' } 
//     );

//     res.status(200).json({ 
//       message: "Login successful",
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email
//       }
//     });

//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };


// module.exports={signupUser,login}


// authController.js

const signUp = require('../models/signUp'); // Model
const bcrypt = require('bcryptjs');         // For password hashing
const jwt = require('jsonwebtoken');        // For token generation

// SIGNUP
const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await signUp.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await signUp.create({ name, email, password: hashedPassword });

    res.status(201).json({ message: "SignUp Successful", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await signUp.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid user" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { signupUser, login };
