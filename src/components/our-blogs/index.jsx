import React from "react";
import CustomHeading from "../reusable/custom-heading";
import { blogPosts } from "../../assets/data/brand";
import "./styles.scss";
function OurBlogsSection() {
  return (
    <div className="our-work py-5">
      <CustomHeading title="Our Blogs" />
      <div className="container">
        <div className="row my-3">
          {blogPosts.map((item) => (
            <div className="col-md-4 work-card">
              <img src={item?.image} alt="" />
              <h5>{item?.title}</h5>
              <div className="d-flex">
                <span className="text-muted">{item?.date}</span>
                <span><b className="text-primary"></b></span>
              </div>
              <p className="text-muted">{item?.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OurBlogsSection;
