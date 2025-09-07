import { useState } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer"; // ✅ Footer import kiya
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import About from "./pages/About";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      {/* Navbar Top */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About/>} />
      </Routes>

      {/* Footer Bottom */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
