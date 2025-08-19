import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import "./index.css";
import Room from "./Pages/Room";
const App = () => {
  return (
    <>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/room/:roomId" element={<Room></Room>}></Route>
        </Routes>
      </div>
    </>
  );
};

export default App;
