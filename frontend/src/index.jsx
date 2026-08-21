import { StrictMode } from 'react'
import './index.css'

import ReactDOM from "react-dom/client";
import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Todos from './pages/Todos.jsx'
import TokenPopup from './pages/TokenPopup.jsx'
import React from 'react';



export default function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/todos" element={<Todos />} />
                <Route path="/popup" element={<TokenPopup />} />
            </Routes>
        </HashRouter>
    );
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
