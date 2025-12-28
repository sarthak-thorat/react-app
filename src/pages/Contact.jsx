import React from 'react';

const Contact = () => {
    return (
        <div>
            <section id="page-header" className="about-header" style={{
                backgroundImage: "url('https://i.postimg.cc/8C7q8h4r/banner.png')",
                width: "100%",
                height: "40vh",
                backgroundSize: "cover",
                display: "flex",
                justifyContent: "center",
                textAlign: "center",
                flexDirection: "column",
                padding: "14px",
            }}>
                <h2 style={{ color: "#fff" }}>#Let's_talk</h2>
                <p style={{ color: "#fff" }}>LEAVE A MESSAGE, We love to hear from you!</p>
            </section>

            <section id="contact-details" className="section-p1" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div className="details" style={{ width: "40%" }}>
                    <span>GET IN TOUCH</span>
                    <h2>Visit one of our agency locations or contact us today</h2>
                    <h3>Head Office</h3>
                    <div style={{ listStyle: "none", padding: "0" }}>
                        <li style={{ display: "flex", padding: "10px 0" }}>
                            <i className="fal fa-map" style={{ fontSize: "14px", paddingRight: "22px" }}></i>
                            <p style={{ margin: "0", fontSize: "14px" }}>56 Glassford Street Glasgow G1 1UL New York</p>
                        </li>
                        <li style={{ display: "flex", padding: "10px 0" }}>
                            <i className="far fa-envelope" style={{ fontSize: "14px", paddingRight: "22px" }}></i>
                            <p style={{ margin: "0", fontSize: "14px" }}>contact@example.com</p>
                        </li>
                        <li style={{ display: "flex", padding: "10px 0" }}>
                            <i className="fas fa-phone-alt" style={{ fontSize: "14px", paddingRight: "22px" }}></i>
                            <p style={{ margin: "0", fontSize: "14px" }}>contact@example.com</p>
                        </li>
                        <li style={{ display: "flex", padding: "10px 0" }}>
                            <i className="far fa-clock" style={{ fontSize: "14px", paddingRight: "22px" }}></i>
                            <p style={{ margin: "0", fontSize: "14px" }}>Monday to Saturday: 9.00am to 16.00pm</p>
                        </li>
                    </div>
                </div>

                <div className="map" style={{ width: "55%", height: "400px" }}>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2469.8088025254456!2d-1.2565554848825832!3d51.75481971515967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876c6a9ef8c485b%3A0xd2ff1883a001afed!2sUniversity%20of%20Oxford!5e0!3m2!1sen!2smy!4v1626084428014!5m2!1sen!2smy"
                        width="100%" height="100%" style={{ border: "0" }} allowFullScreen="" loading="lazy"></iframe>
                </div>
            </section>

            <section id="form-details" style={{ display: "flex", justifyContent: "space-between", margin: "30px", padding: "80px", border: "1px solid #e1e1e1" }}>
                <form action="" style={{ width: "65%", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <span>LEAVE A MESSAGE</span>
                    <h2 style={{ fontSize: "26px", lineHeight: "35px", padding: "20px 0" }}>We love to hear from you</h2>
                    <input type="text" placeholder="Your Name" style={{ width: "100%", padding: "12px 15px", outline: "none", marginBottom: "20px", border: "1px solid #e1e1e1" }} />
                    <input type="text" placeholder="E-mail" style={{ width: "100%", padding: "12px 15px", outline: "none", marginBottom: "20px", border: "1px solid #e1e1e1" }} />
                    <input type="text" placeholder="Subject" style={{ width: "100%", padding: "12px 15px", outline: "none", marginBottom: "20px", border: "1px solid #e1e1e1" }} />
                    <textarea name="" id="" cols="30" rows="10" placeholder="Your Message" style={{ width: "100%", padding: "12px 15px", outline: "none", marginBottom: "20px", border: "1px solid #e1e1e1" }}></textarea>
                    <button className="btn normal">Submit</button>
                </form>

                <div className="people" style={{ width: "30%" }}>
                    <div style={{ paddingBottom: "25px", display: "flex", alignItems: "flex-start" }}>
                        <img src="https://i.postimg.cc/1301D5M6/1.png" alt="" style={{ width: "65px", height: "65px", objectFit: "cover", marginRight: "15px" }} />
                        <p style={{ margin: "0", fontSize: "13px", lineHeight: "25px" }}>
                            <span style={{ display: "block", fontSize: "16px", fontWeight: "600", color: "#000" }}>John Doe</span>
                            Senior Marketing Manager <br /> Phone: + 000 123 000 77 88 <br /> Email: contact@example.com
                        </p>
                    </div>
                    <div style={{ paddingBottom: "25px", display: "flex", alignItems: "flex-start" }}>
                        <img src="https://i.postimg.cc/QdJbZc6f/2.png" alt="" style={{ width: "65px", height: "65px", objectFit: "cover", marginRight: "15px" }} />
                        <p style={{ margin: "0", fontSize: "13px", lineHeight: "25px" }}>
                            <span style={{ display: "block", fontSize: "16px", fontWeight: "600", color: "#000" }}>William Smith</span>
                            Senior Marketing Manager <br /> Phone: + 000 123 000 77 88 <br /> Email: contact@example.com
                        </p>
                    </div>
                    <div style={{ paddingBottom: "25px", display: "flex", alignItems: "flex-start" }}>
                        <img src="https://i.postimg.cc/fy90qffV/3.png" alt="" style={{ width: "65px", height: "65px", objectFit: "cover", marginRight: "15px" }} />
                        <p style={{ margin: "0", fontSize: "13px", lineHeight: "25px" }}>
                            <span style={{ display: "block", fontSize: "16px", fontWeight: "600", color: "#000" }}>Emma Stone</span>
                            Senior Marketing Manager <br /> Phone: + 000 123 000 77 88 <br /> Email: contact@example.com
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
