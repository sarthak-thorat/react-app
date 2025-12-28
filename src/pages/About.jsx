import React from 'react';
import FeatureSection from '../components/FeatureSection';

const About = () => {
    return (
        <div>
            <section id="page-header" className="about-header" style={{
                backgroundImage: "url('https://i.postimg.cc/kX8pkZgq/about-banner.jpg')",
                width: "100%",
                height: "40vh",
                backgroundSize: "cover",
                display: "flex",
                justifyContent: "center",
                textAlign: "center",
                flexDirection: "column",
                padding: "14px",
            }}>
                <h2 style={{ color: "#fff" }}>#KnowUs</h2>
                <p style={{ color: "#fff" }}>Lorem ipsum dolor sit amet, consectetur</p>
            </section>

            <section id="about-head" className="section-p1" style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                <img src="https://i.postimg.cc/mg69bWXm/a6.jpg" alt="" style={{ width: "50%", minWidth: "300px" }} />
                <div style={{ width: "50%", paddingLeft: "40px" }}>
                    <h2>Who We Are?</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                        quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
                        cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
                        proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    <br />
                    <abbr title="" style={{ textDecoration: "none" }}>Create stunning images with as much or as little control as you like thanks to a choice of Basic and Creative modes.</abbr>
                    <br /><br />
                    <marquee bgcolor="#ccc" loop="-1" scrollamount="5" width="100%">Create stunning images with as much or as little control as you like thanks to a choice of Basic and Creative modes.</marquee>
                </div>
            </section>

            <section id="about-app" className="section-p1" style={{ textAlign: "center" }}>
                <h1>Download Our <a href="#">App</a></h1>
                <div className="video" style={{ width: "70%", height: "100%", margin: "30px auto 0 auto" }}>
                    <video autoPlay muted loop src="https://i.postimg.cc/sXqY5y9X/1.mp4" style={{ width: "100%", height: "100%", borderRadius: "20px" }}></video>
                </div>
            </section>

            <FeatureSection />
        </div>
    );
};

export default About;
