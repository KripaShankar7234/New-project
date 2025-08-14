// let users=[
//     {
//         id:1, name:"Yash"},
//     {id:2, name:"Abhay"}

// ];
const User=require('../models/userModel');

//get all user
const getAllUsers=async(req,res)=>{
    // res.json(users);

    try{
        const users=await User.find();
        res.status(200).json(users);

    }
    catch(error){
        res.status(500).json({message:error.message});

    }
};
const getAllById= async(req,res)=>{
    try{
    const user=await User.findById(req.params.id);
    if (!user) return res.status(404).send("User not found");
    res.status(200);
    }
catch(error){
        res.status(500).json({message:error.message});

    };
    
    
};
const CreateUser= async(req,res)=>{
    const{name,email,age}=req.body

    if(!name||!email)
        {return res.status(404).send ("Name and Email is not defined.");

        }
        try{
    const newUser=await User.create({name,email,age});
    res.status(200).json(newUser);
        }
        catch(error){
            res.status(500).json({mesage:error.message});
        }
    
// users.push(NewUser);
// res.status(201).json({message:'Create user is succesfully ',users})

}

// const UpdateUser = (req, res) => {
//     const id = parseInt(req.params.id);
//     const { name } = req.body;
//     // console.log(name);

//     const index = users.findIndex(u => u.id === id);
//     if (index === -1) {
//         return res.status(404).json({ message: "student not found" });
//     }

//     if (name) users[index].name = name;

//     res.status(200).json({ message: 'User updated successfully', users: users[index] });
// };

// const  UpdateUser=(req,res)=>{
//   const {id}=req.params
//   const {name}=req.body
//   const user=users.find(u=>u.id===parseInt(id));
//   if(!user){
//     res.status(404).send("user not found")
//     return
//   }
//   if(!name){
//     res.status(404).send("user name in not defined")
//     return 
//   }
//   user.name=name
//   res.json(user)
// }


// const deleteUser = (req, res) => {
//     const { id } = req.params;
//     const index = users.findIndex(u => u.id === parseInt(id));

//     if (index === -1) return res.status(404).send("User not found");

//     const deletedUser = users.splice(index, 1);
//     res.json(deletedUser[0]);
// };



module.exports = { getAllUsers, getAllById, CreateUser };
