import React from 'react'
import Home from './home/home'
import SignUp from './components/SignUp'
import Course from './courses/Courses'
import { Route, Routes } from "react-router-dom"
import ContactUs from './components/Contact'

function App() {
  return (
    <>
      <div>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course" element={<Course />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/contactUs' element={<ContactUs />} />
        </Routes>
      </div>
    </>
    
  )
}

export default App