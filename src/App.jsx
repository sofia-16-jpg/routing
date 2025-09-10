import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Dash from "./layouts/Dashbroad/Dash";
import Setting from "./pages/Settings/Setting";
import Profil from "./pages/Profile/Profil";
import Product from "./pages/Product/Product";
import Error404 from "./pages/Error404/Error404";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product/:id" element={<Product />} />
      <Route path="*" element={<Error404 />} />

      <Route path="/dash" element={<Dash />}>
        <Route path="profil" element={<Profil />} />
        <Route path="setting" element={<Setting />} />
      </Route>
    </Routes>
  );
}

export default App;
