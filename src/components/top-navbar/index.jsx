import React, { useState } from "react";
import { RiMenu3Fill } from "react-icons/ri";
import { IoCloseCircleOutline } from "react-icons/io5";
import "./styles.scss";
function TopNavBar() {
  const [isActive, setIsActive] = useState(false);
  const toggleMenu = () => {
    setIsActive(!isActive);
  };
  return (
    <div className="container d-flex justify-content-between top-nav-bar">
      <span>CREATIVE PHOTOGRAPHY</span>
      <button onClick={toggleMenu} className="open-nav">
        <RiMenu3Fill className="menu-icon" />
      </button>
        {/* menu */}
      <div className={`side-menu d-block ${isActive ? "active-nav" : ""}`}>
        <button className="close-icon" onClick={toggleMenu}>
          <IoCloseCircleOutline size={23} />
        </button>
      <div>
          <span>Home</span>
        </div>
        <div>
          <span>About</span>
        </div>
        <div>
          <span>Contact</span>
        </div>
        <div>
          <span>Services</span>
        </div>
        <div>
          <span>Our Work</span>
        </div>
        <div>
          <span>Our Testimonials</span>
        </div>
      </div>
    </div>
  );
}

export default TopNavBar;
