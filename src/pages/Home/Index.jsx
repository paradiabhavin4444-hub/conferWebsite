import Speakers from "../Speakers";
import Schedule from "../Timetable";
import About from "./About";
import React from "react";

const Index = () => {
  return (
    <>
      <About />
      <Speakers />
      <Schedule />
    </>
  );
};

export default Index;