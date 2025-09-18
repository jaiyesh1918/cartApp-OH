// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Routes, Route, Link } from "react-router";
import Login from "./components/login/Login";
import CartPage from "./components/cartPage/CartPage";
import './App.css'

function App() {
  return (
    <>
     <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="*" element={<Login />} />
     </Routes>
    </>
  )
}

export default App
