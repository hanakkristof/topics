import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router'
import { Home } from './pages/Home'
import { FlashCards } from './pages/FlashCards'
import { Addform } from './pages/Addform'
import { AddTopic } from './components/AddTopic'

function App() {



  return (
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path='/addnew' element={<Addform/>}/>
    <Route path='/addtopic' element={<AddTopic/>}/>
    <Route path='/topic/:id' element={<FlashCards/>}/>
  </Routes>
  )
}

export default App
