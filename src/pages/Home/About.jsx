import aboutImg from '../../assets/images/img3.jpg';

const About = () => {

    return (
        <>

            <section className="about-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 text-white">
                            <span className="small-title">ABOUT CONFERENCE</span>
                            <h2 className="about-heading">
                                WELCOME TO THE PROJECT MANAGEMENT
                            </h2>
                            <p className="about-text">
                                The Project Management is a platform to learn expert techniques for
                                building successful project teams, creating efficient plans and
                                implementing effective tracking measures to ensure your projects
                                come in on deadline and on budget.
                            </p>

                            <button className="btn2 mt-3">INTERESTED →</button>
                        </div>
                        <div className="col-lg-6 text-center">
                            <div className="shape-image">
                                <img src={aboutImg} alt="about" />
                            </div>
                        </div>

                    </div>
                    <div className="countdown-wrapper">
                        <div className="count-box">
                            <h3>3</h3><span>Months</span>
                        </div>
                        <div className="count-box">
                            <h3>9</h3><span>Days</span>
                        </div>
                        <div className="count-box">
                            <h3>19</h3><span>Hours</span>
                        </div>
                        <div className="count-box">
                            <h3>58</h3><span>Minutes</span>
                        </div>
                        <div className="count-box">
                            <h3>50</h3><span>Seconds</span>
                        </div>
                    </div>

                </div>
            </section>

        </>
    )
}
export default About