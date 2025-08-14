import React from 'react'
import { useState } from 'react'

const Login = () => {
const [form,setForm]=useState({email:"",password:""});

const handleSubmit=async(e)=>{
    e.preventDefault();

    const res=await fetch('http://localhost:3000/login',{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(form)
    });

    const data=await res.json();
    if(data.token){
        localStorage.setItem("token",data.chunk);
        alert("Login succesfull")
    }
    else{
        alert(data.msg)
    }
};

  return (

    <form onSubmit={handleSubmit}>
        <input type="email" placeholder='Email' onChange={e=>setForm({...form,email:e.target.value})}/>
        <input type="password" placeholder='Password' onChange={e=>setForm({...form,password:e.target.value})}/>

        <button type='submit'>Login</button>
    </form>
)
}

export default Login