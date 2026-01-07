import "../index.css";

import "../modal.css";
import { useState } from "react";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import products from "./Products";


export default function Home() {

  const navigate =useNavigate();
  


  return (
    <>
      <section style={{ display: "flex", justifyContent: "center" }}>
        <div
          id="carouselExampleIndicators"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="2500"
        >
          {/* Indicators */}
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>

          {/* Slides */}
          <div className="carousel-inner" style={{ position: "relative" }}>
            <div className="carousel-item carousel active">
              <img
                src="/image.png"
                className="d-block w-100"
                alt="Furniture 1"
              />
            </div>
            <div className="carousel-item">
              <div className="carousel2">
                <div className="hero-text">
                  <h1>Comfort Meets Elegance</h1>
                  <p>
                    Explore our exclusive range of modern furniture that adds
                    beauty, comfort, and functionality to your home.
                  </p>
                  <button>Shop Now</button>
                </div>
                <img
                  className="image2"
                  src="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
                  alt="Furniture Display"
                  style={{ borderRadius: "30px" }}
                />
              </div>
            </div>
            <div className="carousel-item">
              <img
                src="/images/table1.jpg"
                className="d-block w-100"
                alt="Furniture 3"
              />
            </div>
          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      <div className="new-arrival">
        <img
          src="/7bea692c-d85d-445e-a738-963481545d10-removebg-preview.jpg"
          id="new-arrival"
          alt=""
        />
      </div>
      <div className="products">
        {products.map((product, index) => (
          <div
            key={index}    
            className="product"
            onClick={() => {   
              navigate(`/product/${index}`)
             ;
            }}
          >
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>




     

    </>
  );
}
