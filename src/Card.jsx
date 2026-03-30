import React from "react";
import Skill from "./Skill";
import "./index.css";
import Profile from "./Profile";
import Counter from "./Counter";
import Footer from "./Footer";

function Card() {
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="darkbg text-center mt-4">
        <Profile />
        <Skill />
        <Counter />
        <Footer />
      </div>
    </div>
  );
}

export default Card;