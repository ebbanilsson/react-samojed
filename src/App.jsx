import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Gallery from "./pages/Gallery";
import History from "./pages/History";
import Dogs from "./pages/Dogs";
import Contact from "./pages/Contact";

import "./assets.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/galleri" element={<Gallery />} />
        <Route path="/historik" element={<History />} />
        <Route path="/hundar" element={<Dogs />} />
        <Route path="/kontakt" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;