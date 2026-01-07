import { Link,NavLink } from "react-router-dom";
import "../index.css";

export default function Navbar() {
  return (
    <nav>
      <img src="/WhatsApp Image 2025-10-15 at 4.15.35 PM.jpeg" alt="Dinesh Furnitures Logo" />
      <ul>
        <li ><NavLink to="/">Home</NavLink></li>
        <li>< NavLink to="/about">About Us</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
        <li><NavLink to="/gallery">Gallery</NavLink></li>
        
        

      </ul>
       <form class="d-flex">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
      
    </nav>
  );
}