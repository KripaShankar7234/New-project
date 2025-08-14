import React, { useState } from 'react'

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:3000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();
    setMessage(data.message);
  };

  return (
    <>
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h2>Sign Up Form</h2>
        <form onSubmit={handleSignup}>
          <input type="text" placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} />
          <br />
          <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
          <br />
          <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
          <br />
          <button type='submit'>SignUp</button>
        </form>
        <p style={{ color: "green" }}>{message}</p>
      </div>
    </>
  )
}

export default SignUp