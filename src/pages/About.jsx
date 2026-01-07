import React from "react";
import "../index.css";
import "../service.css"
import { Images } from "lucide-react";
import { Image } from "react-bootstrap";

function About() {
  return (
    <>
    <div style={{display:"flex",justifyContent:"space-between"}}>
      
         <div
        className="hero about"
        style={{
          backgroundColor: "white",
          flexDirection: "column",
          textAlign: "center",
          padding: "40px 40px",
          marginTop:"5rem",
          marginLeft:"7rem",
          paddingBottom:"5rem"
        }}
      >
        <h1 style={{ color: "var(--teal)", fontSize: "46px", marginBottom: "10px" }}>
          About Dinesh Furnitures     
        </h1>
        <p style={{ color: "#555", maxWidth: "700px", lineHeight: "1.6", fontSize: "20px" }}>
          At <strong>Dinesh Furnitures</strong>, we believe that furniture isn’t just about filling
          space — it’s about creating a home. Since our humble beginnings, we have been committed to
          blending timeless craftsmanship with modern design to provide elegant, durable, and
          affordable furniture for every lifestyle.
        </p>
      </div>

      {/* Vision and Mission Section */}
      <div className="featured" style={{ backgroundColor: "var(--bg-light),",width:"50%",marginRight:"3rem" }}>
        <h2>Our Vision & Mission</h2>
        <div style={{display:"flex"}}></div>
        <div
          style={{
            display:"flex",
            flexDirection:"row",
            
            
            
            justifyContent: "center",
            gap: "30px",
            marginLeft:"4rem",
            
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              width: "300px",
              padding: "25px",
              textAlign: "center",

            }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Vision Icon"
              style={{ width: "70px", marginBottom: "15px" }}
            />
            <h3 style={{ color: "var(--brown)" }}>Our Vision</h3>
            <p style={{ color: "#555" }}>
              To be recognized as a trusted furniture brand that delivers comfort, quality, and style
              to every home in India.
            </p>
          </div>

          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              width: "300px",
              padding: "25px",
              textAlign: "center",
            }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/1903/1903162.png"
              alt="Mission Icon"
              style={{ width: "70px", marginBottom: "15px" }}
            />
            <h3 style={{ color: "var(--brown)" }}>Our Mission</h3>
            <p style={{ color: "#555" }}>
              To craft furniture that combines tradition, comfort, and innovation — enhancing lives
              through design and durability.
            </p>
          </div>
        </div>
      </div>

      
      


    </div>
    <div style={{backgroundColor:"black",width:"95%",height:"2px",margin:"2rem auto"}}></div>
     <h2 className="services-title" style={{marginLeft:"4rem",textAlign:"center"}}>Our Services</h2>

  <div className="services-container">
    {[
      { image: "https://ii1.pepperfry.com/media/catalog/product/w/e/1100x1210/wendy-king-size-bed-with-storage-in-light-walnut-finish-by-trendsbee-wendy-king-size-bed-with-storag-pgysdm.jpg", title: "Build Beds", desc: "Custom size designer wooden beds with strong durability." },
      { image: "📺", title: "TV Units", desc: "Modern TV back panel & wall frame designs for your living room." },
      { image: "🚪", title: "Cupboards", desc: "Premium cupboards with maximum storage & elegant finishing." },
      { image: "👗", title: "Wardrobes", desc: "Luxury wardrobes designed with style & space optimization." },
      { image: "🏠", title: "Doors", desc: "High-quality wooden doors with premium texture and polish." },
      { image: "🌳", title: "Outdoor Frames", desc: "Weather-resistant outdoor frames and wooden structures." }
    ].map((service, index) => (
      <div className="service-card" key={index}>
       <img src={service.image }alt={service.title} className="service-icon" />
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
      </div>
    ))}
  </div>
    
    
      {/* Our Story Section */}
     
    </>
    
  );
}

export default About;
