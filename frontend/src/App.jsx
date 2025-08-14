import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SignUp from './page/signup'
import Login from './page/Login'

function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  

      
    </>
  )
}

export default App
