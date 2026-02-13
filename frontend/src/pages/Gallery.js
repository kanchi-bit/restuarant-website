import React from "react";
import "./Gallery.css";

const images = [
  "https://source.unsplash.com/600x400/?restaurant",
  "https://source.unsplash.com/600x400/?food",
  "https://source.unsplash.com/600x400/?dinner",
  "https://source.unsplash.com/600x400/?cafe",
  "https://source.unsplash.com/600x400/?kitchen",
  "https://source.unsplash.com/600x400/?dessert"
];

const Gallery = () => {
  return (
    <div className="gallery-page">
      <h1>Gallery</h1>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img src={img} alt="gallery" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
