import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ArtworkForm from "./components/ArtworkForm";
import ArtworkGallery from "./components/ArtworkGallery";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark p-3">
        <Link to="/" className="navbar-brand">Art Gallery</Link>
        <Link to="/add" className="btn btn-light">Add Artwork</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ArtworkGallery />} />
        <Route path="/add" element={<ArtworkForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
