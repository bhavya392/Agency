import React from "react";
import CustomHeading from "../reusable/custom-heading";
import { testimonials } from "../../assets/data/brand";
import * as FaIcons from "react-icons/fa";
import "./styles.scss";
function Testimonials() {
  return (
    <div className="our-studio py-5">
      <CustomHeading title="Testimonials" />
      <div className="container">
        <div className="row my-3">
          {testimonials.map((item) => (
            <div className="col-md-4 testimonial-card">
              <img src={item?.image} alt="" /> <br />
              <div className="my-2"><i>{item?.review}</i></div>
              <p>-- {item?.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
