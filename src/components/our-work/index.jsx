import React from "react";
import CustomHeading from "../reusable/custom-heading";
import { ourWork } from "../../assets/data/brand";
import "./styles.scss";
function OurWorkSection() {
  return (
    <div className="our-work py-5">
      <CustomHeading title="Our Work" />
      <div className="container">
        <div className="row my-3">
          {ourWork.map((item) => (
            <div className="col-md-4 work-card">
              <img src={item?.imageUrl} alt="" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OurWorkSection;
