import { useState } from 'react'
import logo from "./assets/logo.png"
import { AiFillAlert } from 'react-icons/ai';
import { AiFillAlipayCircle } from 'react-icons/ai';

import './App.css'
import Navbar from './components/navbar/navbar';
import Home from './components/home/home';
import SERVICES from './components/SERVICES/SERVICES';
import About from './components/about/about';
import PORTFALIO from './components/PORTFALIO/PORTFALIO';
import { Route, Routes } from 'react-router-dom';


function App() {

  // const [count, setCount] = useState(0)
  // // const [lessCount, setLessCount] = useState(0)
  // const [showName, setShowName] = useState(false)



  // let std_name = ["safdar", 'aiza', 'sheru', 'sobia', 'iram', 'kinza', 'sidra',]

  // const updateValue = () => {
  //   setCount(count + 1)
  // }

  // const lessValue = () => {
  //   setCount(count - 1)
  // }

  // const reset = () => {
  //   setCount(0)
  // }

  // const displayData = () => {
  //   setShowName(!showName)
  // }


  return (
    <>
       <Navbar />

      <Routes>
        <Route  path="/" element={<Home/>}/>
        <Route  path="/SERVICES" element={<SERVICES/>}/>
        <Route  path="/about" element={<About/>}/>
        <Route  path="/PORTFALIO" element={<PORTFALIO/>}/>        

      </Routes> 

      <Home />

    </>
  )
}

export default App;











