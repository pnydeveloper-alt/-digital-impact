import react from "react";
import flagusa from '../../assets/usa.png';
import flaguk from '../../assets/Uk-flag-removebg-preview.png';
import flagcanada from '../../assets/canada-flag.png';

import { CiFacebook } from "react-icons/ci";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa";
import { PiTwitterLogoLight } from "react-icons/pi";
import './about.css'
import { Link, Links } from "react-router-dom";

const About = () => {
    return (
        <>

            <main>
                <h1>EVERYTHING YOU NEED TO KNOW ABOUT</h1>
                <div className="heading1">
                    <h2>THE DIGITAL IMPACTS</h2>
                    <p className="para1"> The Digital Impacts create a perfect company for its customers. Digital Impacts offers the best services to ensure your business thrives online.<br /> Because we partner with our clients with a team of professionals, we can to provide the best on our side. We strive to be leaders in digital <br /> marketing services worldwide by revolutionizing the industry and setting new standards of professionalism and success.</p>
                </div>

                <div className="heading2">
                    <h2>OUR VISION</h2>
                    <p className="para2">
                        We strive to be leaders in digital marketing services across the world by revolutionizing the industry and setting new standards of <br /> professionalism and success. Our vision is to become a top agency offering online marketing strategies, digital sales solutions, and internet <br /> brand management in the international business sphere.</p>
                </div>

                <div className="heading3">
                    <h2>OUR MISSION</h2>
                    <p className="para3"> Our mission is to partner with customers for their success as we create diverse client base including companies and individuals functioning in <br /> many different fields and economies. We will be best in providing consistently successful, unique, and forward-thinking digital marketing <br /> solutions that take into account the individual requirements and unique demands of each client.</p>
                </div>
            </main>

            <section className="about---section">
                <div class="About">
                    <h1 class="AboutUs1">10000+</h1>
                    <h2 class="AboutUs2">Domain Registered</h2>
                </div>

                <div class="About---div2">
                    <h1 class="AboutUs3">90000+</h1>
                    <h2 class="AboutUs4">Websites Hosted</h2>
                </div>

                <div class="About---div3">
                    <h1 class="AboutUs5">45000+</h1>
                    <h2 class="AboutUs6">Customers</h2>
                </div>
            </section>


            <footer className="footer">

                <div className="footer-container">

                    <div className="footer-box">
                        <h3>COMPANY</h3>

                        <ul className="footer---list">
                            <li> <a href="#">About Us</a></li>
                            <li> <a href="#">Why Choose Us</a></li>
                            <li> <a href="#">Team</a></li>
                            <li> <a href="#">Pricing & Plans</a></li>
                            <li> <a href="#">Contacts</a></li>
                            <li> <a href="#">Investors</a></li>
                        </ul>
                    </div>


                    <div className="footer-box">
                        <h3>SERVICES</h3>

                        <ul className="footer---list">

                            <li> <a href="#">About Us</a></li>
                            <li> <a href="#">Why Choose Us</a></li>
                            <li> <a href="#">Team</a></li>
                            <li> <a href="#">Pricing & Plans</a></li>
                            <li> <a href="#">Contacts</a></li>
                            <li> <a href="#">Investors</a></li>

                        </ul>
                    </div>


                    <div className="footer-box">
                        <h3>RESOURCES</h3>

                        <ul className="footer---list">
                            <li> <a href="#">portfolio</a></li>
                            <li> <a href="#">Terms of Services</a></li>
                            <li> <a href="#">Help & FAQ</a></li>
                            <li> <a href="#">Contact Us</a></li>
                            <li> <a href="#">Site Map</a></li>
                        </ul>

                        <button className="follow-btn">Follow Us</button>

                        <div className="social-icons">

                            <CiFacebook className="icons" />
                            <BsInstagram className="icons" />
                            <FaLinkedinIn className="icons" />
                            <PiTwitterLogoLight className="icons" />

                        </div>
                    </div>
                </div>

                {/* last images */}

                <div style={{ display: 'flex' }}>

                    <div className="img1">
                        <img src={flagusa} alt="usa-flag" className="about---image" />
                        <h5>USA :</h5>
                        <p className="usa--paragraph">1st Avenue, SW, Hickory,NC,&nbsp:USA</p>
                        <p className="usa--paragraph">Email: info@thedigitalimpacts.com</p>

                    </div>


                    <div className="img2">
                        <img src={flaguk} alt="usa-flag" className="about---image" />
                        <h5>UK :</h5>
                        <p className="uk--paragraph">Oldham Greater Manchester, United&nbsp:Kingdom</p>
                        <p className="uk--paragraph">Email: info@thedigitalimpacts.com</p>
                    </div>


                    <div className="img3">
                        <img src={flagcanada} alt="usa-flag" className="about---image"/>
                        <h5>CANADA :</h5>
                        <p className="canada--paragraph">92 Avenue, Surrey, BC, Canada</p>
                        <p className="canada--paragraph">Email: info@thedigitalimpacts.com</p>
                    </div>

                </div>

                <div className="Footer-line"></div>

                <div class="Footer--Copyright">
                    <p>Copyright © 2022 The Digital Impacts. All rights reserved</p>
                </div>


            </footer>



        </>
    )
}
export default About;