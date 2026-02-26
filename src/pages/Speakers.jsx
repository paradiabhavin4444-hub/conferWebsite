import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import Img7 from "../assets/images/img7.jpg";
import Img8 from "../assets/images/img8.jpg";
import Img9 from "../assets/images/img9.jpg";
import Img10 from "../assets/images/img10.jpg";
import Img11 from "../assets/images/img11.jpg";
import Img12 from "../assets/images/img12.jpg";


const speakers = [
  {
    name: "Albert Barnes",
    role: "Founder",
    img: Img7
  },
  {
    name: "Patricia Stanley",
    role: "Product Lead",
    img: Img8
  },
  {
    name: "Evelyn Stone",
    role: "Photographer",
    img: Img9
  },
  {
    name: "Emma Watson",
    role: "Designer",
    img:Img10,
  },
  {
    name: "Susan Hopkins",
    role: "UX Manager",
    img: Img11,
  },
  {
    name: "Michael Fowler",
    role: "Product Design",
    img: Img12,
  },
];

const Speakers = () => {
  return (
    <section className="speaker-section">
      <div className="container">
        <h5>OUR SPEAKERS</h5>
        <h2>WHO'S SPEAKING</h2>

        <div className="grid">
          {speakers.map((speaker, index) => (
            <div className="card" key={index}>
              
              <img src={speaker.img} alt={speaker.name} />
              <div className="social-icons">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaLinkedinIn /></a>
              </div>

              <div className="card-content">
                <h4>{speaker.name}</h4>
                <p>{speaker.role}</p>
              </div>

            </div>
          ))}
        </div>

        <div className="btn-wrapper">
          <button>VIEW ALL SPEAKERS →</button>
        </div>
      </div>
    </section>
  );
};

export default Speakers;