import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import products from "./Products";
import "../modal.css";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products[Number(id)];
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (product?.images?.length) {
      setActiveImage(product.images[0]);
    }
  }, [product]);

  if (!product) return <h2>Product not found</h2>;

  return (
    <>
      {/* FIXED BREADCRUMB */}
      <div className="breadcrumb">
        Home &gt; Electronics &gt; Printers &gt; {product.title}
      </div>

      {/* MAIN CONTENT */}
      <div className="product-page">
        {/* LEFT */}
        <div className="image-container-section">
          <div className="thumbnail-column">
            {product.images.map((img, i) => (
              <div
                key={i}
                className={`thumb-box ${activeImage === img ? "active" : ""}`}
                onMouseEnter={() => setActiveImage(img)}
              >
                <img src={img} alt="thumb" />
              </div>
            ))}
          </div>

          <div
            className="main-display-box"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              e.currentTarget.style.setProperty("--x", `${x}%`);
              e.currentTarget.style.setProperty("--y", `${y}%`);
            }}
          >
            <img src={activeImage} alt="main" className="featured-img" />
            <span className="wishlist-heart">❤</span>
          </div>

          <div className="button-row">
            <button className="btn-cart">ADD TO CART</button>
            <button className="btn-buy">BUY NOW</button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="details-info-section">
          <h1>{product.title}</h1>

          <div className="rating-tag">
            {product.rating} ★ ({product.reviews} Ratings)
          </div>

          <div className="price-section">
            <span className="current-price">₹{product.price}</span>
            <span className="old-price">₹{product.mrp}</span>
            <span className="discount-percent">30% off</span>
          </div>

          <p className="description">{product.description}</p>
        </div>
      </div>
    </>
  );
}
