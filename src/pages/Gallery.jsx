import React, { useState, useEffect } from "react";
import axios from "axios";
import "../index.css";
import "../App.css";
import "../gallery.css"

const Gallery = () => {
  const [items, setItems] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Fetch media from backend (from Cloudinary)
  useEffect(() => {
    axios
      .get("http://localhost:5000/gallery") // 🔹 Backend API
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Error loading gallery:", err));
  }, []);

  const openModal = (index) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);

  const next = () => {
    setSelectedIndex((prev) => (prev + 1) % items.length);
  };

  const prev = () => {
    setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const renderMedia = (item, className = "") => {
    if (item.type === "image") {
      return <img src={item.src} alt={item.title} className={className} />;
    }
    if (item.type === "video") {
      return <video src={item.src} controls className={className} />;
    }
    // YouTube support (if added later)
    if (item.type === "youtube") {
      return (
        <iframe
          src={item.src}
          title={item.title}
          className={className}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      );
    }
  };

  return (
    <div className="gallery-page bg-light min-vh-100">
      <header className="bg-teal text-white text-center py-4 shadow Gallery-top">
        <h2>Dinesh Furnitures - Product Gallery</h2>
      </header>

      {/* Gallery Grid */}
      <div className="container py-4 gallery-grid">
        <div className="row g-1 x1 gallery-scroll">
          {items.map((item, index) => (
            <div
              className="col-3"
              key={index}
              onClick={() => openModal(index)}
            >
              <div className="card gallery-item h-100 shadow-sm">
                {renderMedia(item, "card-img-top gallery-img")}
               
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal / Lightbox with carousel navigation */}
      {selectedIndex !== null && (
        <div className="lightbox" onClick={closeModal}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="close-btn" onClick={closeModal}>
              &times;
            </span>

            {/* Previous button */}
            <button className="nav-btn prev" onClick={prev}>
              ❮
            </button>

            {/* Media */}
            {renderMedia(items[selectedIndex], "img-fluid rounded")}

            {/* Next button */}
            <button className="nav-btn next" onClick={next}>
              ❯
            </button>

            {/* Counter */}
            <div className="counter">
              {selectedIndex + 1} / {items.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
