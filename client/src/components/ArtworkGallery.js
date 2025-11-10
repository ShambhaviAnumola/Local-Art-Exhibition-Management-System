import React, { useEffect, useState } from "react";
import axios from "axios";

function ArtworkGallery() {
  const [artworks, setArtworks] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/artworks")
      .then(res => setArtworks(res.data));
  }, []);

  const filtered = artworks.filter(a =>
    filter ? a.category.toLowerCase().includes(filter.toLowerCase()) : true
  );

  return (
    <div className="container mt-4">
      <h3>Art Gallery</h3>
      <input
        type="text"
        placeholder="Filter by category..."
        className="form-control mb-3"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <div className="row">
        {filtered.map((a) => (
          <div key={a._id} className="col-md-4 mb-3">
            <div className="card p-3">
              <h5>{a.title}</h5>
              <p>Artist: {a.artist}</p>
              <p>Category: {a.category}</p>
              <p>Price: ₹{a.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArtworkGallery;
