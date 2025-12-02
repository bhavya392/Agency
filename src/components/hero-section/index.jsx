import React from "react";
import "./styles.scss";
import { heroSection } from "../../assets/data/brand";
function HeroSection() {
  return (
    <div className="hero-section">
      <center>
        <div className="hero-body">
        <h1>{heroSection.heading}</h1>
        <p>{heroSection.description}</p>
        <button>Contact Us</button>
        </div>
      </center>
    </div>
  );
}

export default HeroSection;
