const express =require('express');
const router=express.Router();
const { getAllUsers, getAllById, CreateUser, UpdateUser, deleteUser} = require('../Controller/UserCOntroller');

router.get('/',getAllUsers);
router.get('/:id',getAllById);
router.post('/create',CreateUser)
// router.put('/:id',UpdateUser)0
// router.delete('/:id',deleteUser)

module.exports=router;


