import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
   <nav>
    <NavLink to="/" id="logo">Journals</NavLink>
    <button id="create-journal-btn"><NavLink to="create-journal">Create Journal</NavLink></button>
   </nav>
  )
}

export default Navbar