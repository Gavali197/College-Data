import { BrowserRouter as router, Routes, Route } from "react-router-dom";
import { home } from "../frontend/src/pages/home";
import { about } from "../frontend/src/pages/about";
import { bloglist } from "../frontend/src/pages/bloglist";
import { blogpost } from "../frontend/src/pages/blogpost";
import { notfound } from "../frontend/src/pages/notfound";

import React from 'react'

function app() {
  return (
    <router>
        <div className="app">
        <Routes>
            <Route path="/" element={ <home />} />
            <Route path="/blog/:id" element = {<blogpost /> } />
            <Route path="/blog" element = {<bloglist />} />
            <Route path="/about" element={<about />}  />
            <Route path="*" element={<notfound />} />            
        </Routes>
        </div>
    </router>
    
  )
}

export default app;