import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import StudentCard from './components/StudentCard'
import Dashboard from './pages/DashBoard' 
import Login from './pages/Login'         
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import {Routes, Route} from 'react-router-dom'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'  
import Contacts from './components/Contacts'
import Crash from './pages/Crash'
import Register from './pages/Register'
import AiChatBot from './components/AiChatBot'

const App = () => {
  return (
    <>
     <Navbar/>
    <div className="flex">
       <Sidebar/>
       <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/students" element={<Students/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/contacts" element={<Contacts/>}/>
         <Route path="/crash" element={<Crash/>}/>
        <Route path="/login" element={<Login/>}/>
         <Route path="/register" element={<Register/>}/>
         <Route path="/ai-chat" element={<AiChatBot/>}/>
    
       </Routes>
       {/* <UserInput/>
       <Counter/>
      */}
      </div>
      <Footer/>
      {/* <Login/> */}
      

    </>
  )
}
export default App


