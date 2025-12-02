import React from "react";
import "./styles.scss";
import { services } from "../../assets/data/brand";
import CustomHeading from "../reusable/custom-heading";
import { FaSearch } from "react-icons/fa";
function ServicesSection() {
  return (
    <div className="services-section">
      <div className="container">
        <CustomHeading title="Our Services" />
        <div className="row mt-4 gap-3">
          {services.list.map((item) => (
            <div className="col bg-white p-3 service-card">
              <FaSearch className="icon" />
              <h5>{item?.name}</h5>
              <p>{item?.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesSection;
