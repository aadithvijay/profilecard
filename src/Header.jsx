import React from "react";
import "./index.css";
import { FaReact } from "react-icons/fa";

function Header() {
  return (
    <>
      <div className="head d-flex align-items-center justify-content-center position-fixed w-100">
        <h4 className="">Profile Card <FaReact className="react-icon"/></h4>
      </div>
    </>
  );
}

export default Header;