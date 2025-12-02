import React from "react";
import CustomHeading from "../reusable/custom-heading";
import { ourAchievements } from "../../assets/data/brand";
import * as FaIcons from "react-icons/fa";
import "./styles.scss";
function OurStudio() {
  return (
    <div className="our-studio py-5">
      <CustomHeading title="Our Studio" />
      <div className="container">
        <div className="row my-3">
        <iframe width="885" height="498" src="https://www.youtube.com/embed/mXR571pR4Og" title="12 Camera Movements for CINEMATIC FOOTAGE - CREATIVE SHOT IDEAS for BETTER B-ROLL - Video Shot Ideas" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
      </div>
    </div>
  );
}

export default OurStudio;
