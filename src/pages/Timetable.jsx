import React, { useState } from "react";
// import "./schedule.css";
import { FaClock, FaMapMarkerAlt } from "react-icons/fa";
import Img14 from "../assets/images/img14.jpg";
import Img17 from "../assets/images/img17.jpg";
import Img18 from "../assets/images/img18.jpg";
import Img19 from "../assets/images/img19.jpg";





const scheduleData = {
  monday: [
    {
      title: "Dealing with Difficult People",
      author: "by Gary Armstrong / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img14,
    },
    {
         title: "Crop Insurance Conference",
      author: "by Amanda Hudson / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img17,
    },
      {
         title: "Dealing with Difficult People",
      author: "by Martha Burke / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img18,
    },
      {
         title: "Dealing with Difficult People",
      author: "Gary Armstrongby Jeffrey Morales / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img19,
    },
    
  ],

  tuesday: [
     {
         title: "Crop Insurance Conference",
      author: "by Amanda Hudson / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img17,
    },
      {
         title: "Dealing with Difficult People",
      author: "by Martha Burke / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img18,
    },
      {
         title: "Dealing with Difficult People",
      author: "Gary Armstrongby Jeffrey Morales / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img19,
    },
  ],

  wednesday: [
     {
      title: "Dealing with Difficult People",
      author: "by Gary Armstrong / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img14,
    },
      {
         title: "Dealing with Difficult People",
      author: "Gary Armstrongby Jeffrey Morales / Ceo of Confer",
      date: "12–14 Jan 2032",
      location: "Mountain Resort, Phoenix, USA",
      img: Img19,
    },
    
  ],
};

const Timetable = () => {
  const [activeDay, setActiveDay] = useState("monday");

  return (
    <section className="schedule-section">
      <div className="container">
        <p className="small-title">OUR TIMETABLE</p>
        <h2>SCHEDULE PLAN</h2>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={activeDay === "monday" ? "active" : ""}
            onClick={() => setActiveDay("monday")}
          >
            MONDAY
          </button>
          <button
            className={activeDay === "tuesday" ? "active" : ""}
            onClick={() => setActiveDay("tuesday")}
          >
            TUESDAY
          </button>
          <button
            className={activeDay === "wednesday" ? "active" : ""}
            onClick={() => setActiveDay("wednesday")}
          >
            WEDNESDAY
          </button>
        </div>

        {/* Schedule Cards */}
        {scheduleData[activeDay].map((item, index) => (
          <div className="schedule-card" key={index}>
            <div className="left">
              <img src={item.img} alt="" />
              <div>
                <h4>{item.title}</h4>
                <p>by {item.author} / CEO of Confer</p>
              </div>
            </div>

            <div className="middle">
              <p>
                <FaClock /> {item.date}
              </p>
              <p>
                <FaMapMarkerAlt /> {item.location}
              </p>
            </div>

            <div className="right">
              <button className="view-btn">VIEW MORE →</button>
            </div>
          </div>
        ))}
      </div>
      <div className="download">
  <button className="download-btn">
    DOWNLOAD SCHEDULE (PDF)
  </button>
</div>
    </section>
  );
};

export default Timetable;