import React from "react";
import "./styles.scss";
import { expertise } from "../../assets/data/brand";
import aboutImage from "../../assets/images/about.png";
import ProgressBar from "../reusable/progress-bar";
function AboutSection() {
  return (
    <div className="about-section">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h4>About Us</h4>
            {expertise.description}
          </div>
          <div className="col-md-4 middle">
            <img src={aboutImage} className="fluid" alt="" />
          </div>
          <div className="col-md-4 right">
            <h4>{expertise.heading}</h4>
            {/* expertize bar */}
            {expertise.skills.map((expert) => (
              <ProgressBar item={expert} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;
