import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import CreateJournal from './Components/CreateJournal'
import ViewJournal from './Components/ViewJournal'
import UpdateJournal from './Components/UpdateJournal'
import PageNotFound from './Components/PageNotFound'
import Navbar from './Components/Navbar'
import "./style.css"

const App = () => {
  return <BrowserRouter>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="create-journal"element={<CreateJournal/>}/>
    <Route path="view-journal/:id" element={<ViewJournal/>}/>
    <Route path="update-journal/:id" element={<UpdateJournal/>}/>
    <Route path="*" element={<PageNotFound/>}/>
  </Routes>
  </BrowserRouter>
   
  
}

export default App