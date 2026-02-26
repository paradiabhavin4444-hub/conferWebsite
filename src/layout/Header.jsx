import { NavLink } from "react-router-dom"
import img1 from "../assets/images/logo.png";
// import slider1 from "../assets/images/slider1.jpg";
// import slider2 from "../assets/images/slider2.jpg";

const Header = () => {
  return (
    <>
      <header className="bg">
        <nav class="navbar navbar-expand-lg navbar-light p-4">
          <div class="container">
            <NavLink className="navbar-brand" to="#"><img src={img1} alt="" /></NavLink>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse d-grid gap-5" id="navbarSupportedContent">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fw-bold">
                <li className="nav-item">
                  <NavLink className="nav-link active text-white" aria-current="page" to="#">Home</NavLink>
                </li>
                <li className="nav-item dropdown">
                  <NavLink className="nav-link dropdown-toggle text-white" to="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    PAGES
                  </NavLink>
                  <ul className="dropdown-menu shadow" aria-labelledby="navbarDropdown ">
                    <li><NavLink className="dropdown-item text-black bg-light" to="#">Action</NavLink></li>
                    <li><NavLink className="dropdown-item text-black bg-light" to="#">Another action</NavLink></li>
                    <li><hr className="dropdown-divider text-black bg-light" /></li>
                    <li><NavLink className="dropdown-item text-black bg-light" to="#">Something else here</NavLink></li>
                  </ul>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="#">SPEAKERS</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="#" tabindex="-1" aria-disabled="true">BLOG</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="#">CONTACT</NavLink>
                </li>
              </ul>
              <form className="d-flex">
                <button className="btn2 rounded-pill fw-bold ps-4 pe-4">
                  MORE INFORMATION <i className="fa-solid fa-arrow-right"></i>
                </button>

              </form>
            </div>
          </div>
        </nav>

        {/* slider section */}
        <div id="carouselExampleDark" class="carousel carousel-dark slide" data-bs-ride="carousel">
          <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div class="carousel-inner">
            <div class="carousel-item active" data-bs-interval="10000">
              <img class="d-block w-100 bg1" alt="..." />
              <div class="carousel-caption1 d-none d-md-block">
                <h1>SCIENCE</h1>
                <h2>CONFERENCE</h2>
                <p >SHNGRI-LA HOTEL,BANGKOK,BANGKOK,THAILAND</p>
                <button className=" btn3 btn btn-outline-success rounded-pill fw-bold ps-3 pe-3 text-white border-0 btn btn-primary">MORE INFORMATION <i class="fa-solid fa-arrow-right"></i></button>
              </div>
            </div>
            <div class="carousel-item" data-bs-interval="2000">
              <img class="d-block w-100 bg2" alt="..." />
              <div class="carousel-caption  d-none d-md-block">
                <h5>THE EVENT CONSISTENTLY</h5>
                <h4>OSHA COMPLIANCE</h4>
               <span><i class="fa-solid fa-user"></i>january 14,2032</span>
               <strong><i class="fa-solid fa-calendar"></i>Laura Green</strong>
               <div class="btn-wrapper">
  <button class="btn2">View More <i class="fa-solid fa-arrow-right"></i></button>
  <button class="btn2">Get Ticket <i class="fa-solid fa-arrow-right"></i></button>
</div>

              </div>
            </div>
          </div>
          <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        </div>
      </header>
    </>
  )
}
export default Header