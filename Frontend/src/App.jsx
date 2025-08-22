import React from 'react'
import Home from './home/home'
import SignUp from './components/SignUp'
import Course from './courses/Courses'
import { Navigate, Route, Routes } from "react-router-dom"
import ContactUs from './components/Contact'
import {Toaster} from "react-hot-toast"
import { useAuth } from './context/authProvider'

function App() {
  const [authUser,setAuthUser]=useAuth();
  console.log(authUser);
  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course" 
          element={authUser?<Course />:<Navigate to="/signup" />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/contactUs' element={<ContactUs />} />
        </Routes>
        <Toaster />
      </div>
    </>
    
  )
}

export default App