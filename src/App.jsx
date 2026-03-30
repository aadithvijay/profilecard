import React from "react";
import Header from "./Header";
import Profile from "./Profile";
import Footer from "./Footer";

function App() {
  return (
    <>

      <Header />


      <div className="main-content">
        <Profile />
      </div>


      <Footer />
    </>
  );
}

export default App;