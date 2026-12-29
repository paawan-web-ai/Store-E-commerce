import React from "react";
import Navbar from "./components/Navbar";
import Department from "./components/Department";
import Header from "./components/Header";
import Popular from "./components/Popular";

const App = () => {
  return (
    <div>
      <Navbar />
      <Department />
      <Header />
      <Popular />
    </div>
  );
};

export default App;
