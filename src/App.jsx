import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home/index.jsx';
import AuthLogin from "./pages/AuthLogin";
import { cart } from './pages/cart/index.jsx';

function App(){
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/cart" element={<cart/>}/>
            <Route path="/auth/login" element={<AuthLogin/>}/>
        </Routes>
    );
}
export default App;