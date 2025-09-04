import React, { useEffect } from "react";
import gsap from "gsap";
import "../assets/css/forbidden.css";

const Forbidden = () => {
  useEffect(() => {
    let t1 = gsap.timeline();
    let t2 = gsap.timeline();
    let t3 = gsap.timeline();

    t1.to(".forbidden_cog1", {
      transformOrigin: "50% 50%",
      rotation: "+=360",
      repeat: -1,
      ease: "linear",
      duration: 8,
    });

    t2.to(".forbidden_cog2", {
      transformOrigin: "50% 50%",
      rotation: "-=360",
      repeat: -1,
      ease: "linear",
      duration: 8,
    });

    t3.fromTo(
      ".forbidden_wrong-para",
      { opacity: 0 },
      { opacity: 1, duration: 1, repeat: -1, yoyo: true }
    );
  }, []);

  return (
    <div className="forbidden_container">
      <h1 className="forbidden_first-four">4</h1>
      <div className="forbidden_cog-wheel1">
        <div className="forbidden_cog1">
          <div className="forbidden_top"></div>
          <div className="forbidden_down"></div>
          <div className="forbidden_left-top"></div>
          <div className="forbidden_left-down"></div>
          <div className="forbidden_right-top"></div>
          <div className="forbidden_right-down"></div>
          <div className="forbidden_left"></div>
          <div className="forbidden_right"></div>
        </div>
      </div>

      <div className="forbidden_cog-wheel2">
        <div className="forbidden_cog2">
          <div className="forbidden_top"></div>
          <div className="forbidden_down"></div>
          <div className="forbidden_left-top"></div>
          <div className="forbidden_left-down"></div>
          <div className="forbidden_right-top"></div>
          <div className="forbidden_right-down"></div>
          <div className="forbidden_left"></div>
          <div className="forbidden_right"></div>
        </div>
      </div>
      <h1 className="forbidden_second-four">1</h1>
      <p className="forbidden_wrong-para">Permission non requise</p>
    </div>
  );
};

export default Forbidden;
