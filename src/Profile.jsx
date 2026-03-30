import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaCode } from "react-icons/fa6";
import Skill from "./Skill";
import "./index.css";

function Profile() {
  return (
    <div className="card-wrapper d-flex justify-content-center align-items-center">
      <motion.div
        className="profile-card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.05 }}
      >

        <motion.img
          src="/profilepic.jpeg"
          alt="profile"
          className="avatar"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        />


        <h2 className="name">Aadith Vijay</h2>


        <p className="role">
          <FaCode className="me-2" />
          MERN Stack Developer
        </p>


        <p className="desc">
          Passionate about building modern web applications using React,
          Node.js, and MongoDB. Focused on clean UI and performance.
        </p>


        <Skill />


        <div className="social-icons">
          <FaGithub
            className="icon"
            onClick={() => window.open("https://github.com/aadithvijay", "_blank")}
          />

          <FaLinkedin
            className="icon"
            onClick={() =>
              window.open(
                "https://www.linkedin.com/in/aadith-vijay-4a11453a3/",
                "_blank"
              )
            }
          />
        </div>


        <button
          className="connect-btn"
          onClick={() =>
            window.open("mailto:aadithvijay7@gmail.com")
          }
        >
          Connect
        </button>
      </motion.div>
    </div>
  );
}

export default Profile;