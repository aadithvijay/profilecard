import React, { useState } from "react";
import { FaRegHeart } from "react-icons/fa6";
import "./index.css";
function Counter() {
  const [count, setCount] = useState(0);
  const increase = () => {
    setCount(count + 1);
  };
  return (
    <>
      <div>
        <button
          className="btn text-white rounded-pill w-100 buttn"
          onClick={increase}
        >
          <FaRegHeart className="heart-icon"/> {count}
        </button>
      </div>
    </>
  );
}

export default Counter;