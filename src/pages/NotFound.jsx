import React, { useEffect } from "react";
import gsap from "gsap";
import "../assets/css/notfound.css";

const NotFound = () => {
  useEffect(() => {
    let t1 = gsap.timeline();
    let t2 = gsap.timeline();
    let t3 = gsap.timeline();

    t1.to(".not_found_cog1", {
      transformOrigin: "50% 50%",
      rotation: "+=360",
      repeat: -1,
      ease: "linear",
      duration: 8,
    });

    t2.to(".not_found_cog2", {
      transformOrigin: "50% 50%",
      rotation: "-=360",
      repeat: -1,
      ease: "linear",
      duration: 8,
    });

    t3.fromTo(
      ".not_found_wrong-para",
      { opacity: 0 },
      { opacity: 1, duration: 1, repeat: -1, yoyo: true }
    );
  }, []);

  return (
    <div className="not_found_container">
      <h1 className="not_found_first-four">4</h1>
      <div className="not_found_cog-wheel1">
        <div className="not_found_cog1">
          <div className="not_found_top"></div>
          <div className="not_found_down"></div>
          <div className="not_found_left-top"></div>
          <div className="not_found_left-down"></div>
          <div className="not_found_right-top"></div>
          <div className="not_found_right-down"></div>
          <div className="not_found_left"></div>
          <div className="not_found_right"></div>
        </div>
      </div>

      <div className="not_found_cog-wheel2">
        <div className="not_found_cog2">
          <div className="not_found_top"></div>
          <div className="not_found_down"></div>
          <div className="not_found_left-top"></div>
          <div className="not_found_left-down"></div>
          <div className="not_found_right-top"></div>
          <div className="not_found_right-down"></div>
          <div className="not_found_left"></div>
          <div className="not_found_right"></div>
        </div>
      </div>
      <h1 className="not_found_second-four">4</h1>
      <p className="not_found_wrong-para">Ressource ou page non trouvée</p>
    </div>
  );
};

export default NotFound;
