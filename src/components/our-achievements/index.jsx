import React from "react";
import CustomHeading from "../reusable/custom-heading";
import { ourAchievements } from "../../assets/data/brand";
import * as FaIcons from "react-icons/fa";
import "./styles.scss";
function OurAchievements() {
  return (
    <div className="our-achivements py-5">
      <CustomHeading title="Our Achievements" />
      <div className="container">
        <div className="row my-3">
          {ourAchievements?.stats.map((item) => {
            const IconComponent = FaIcons[item.icon];
            return (
              <div class="d-flex col-md-3 align-items-center achievement-item">
                <div class="flex-shrink-0">
                  {IconComponent && <IconComponent size={40} />}
                </div>
                <div class="flex-grow-1 ms-3 item-text">
                  <h5>{item?.count}</h5>
                  <span>{item?.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default OurAchievements;
