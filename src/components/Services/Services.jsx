import react from "react";
import flagusa from '../../assets/usa.png';
import flaguk from '../../assets/Uk-flag-removebg-preview.png';
import flagcanada from '../../assets/canada-flag.png';
import img1 from '../../assets/Estate.png';
import img2 from '../../assets/education.png';
import img3 from '../../assets/commerce.png';
import img4 from '../../assets/Hospitality.png';
import img5 from '../../assets/Health-Car.png';
import img6 from '../../assets/Fintech.png';

import { CiFacebook } from "react-icons/ci";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa";
import { PiTwitterLogoLight } from "react-icons/pi";


import './Services.css'
import { GiCarDoor } from "react-icons/gi";
const Services = () => {
    return (
        <>
            <div className="safdar">
                <h1>We <span className="iram">Provide</span >
                    The Best <br /> Services With
                    <span className="iram">Our <br />Developers</span>
                </h1>
            </div>


            {/* upper cards  */}

            <div className="services-cards">

                <div className="services-cards">
                    <card className="services--card1">
                        <h3>Web Development</h3>
                        <h2>
                            <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M864 736c0-111.6-65.4-208-160-252.9V317.3c0-15.1-5.3-29.7-15.1-41.2L536.5 95.4C530.1 87.8 521 84 512 84s-18.1 3.8-24.5 11.4L335.1 276.1a63.97 63.97 0 0 0-15.1 41.2v165.8C225.4 528 160 624.4 160 736h156.5c-2.3 7.2-3.5 15-3.5 23.8 0 22.1 7.6 43.7 21.4 60.8a97.2 97.2 0 0 0 43.1 30.6c23.1 54 75.6 88.8 134.5 88.8 29.1 0 57.3-8.6 81.4-24.8 23.6-15.8 41.9-37.9 53-64a97 97 0 0 0 43.1-30.5 97.52 97.52 0 0 0 21.4-60.8c0-8.4-1.1-16.4-3.1-23.8H864zM762.3 621.4c9.4 14.6 17 30.3 22.5 46.6H700V558.7a211.6 211.6 0 0 1 62.3 62.7zM388 483.1V318.8l124-147 124 147V668H388V483.1zM239.2 668c5.5-16.3 13.1-32 22.5-46.6 16.3-25.2 37.5-46.5 62.3-62.7V668h-84.8zm388.9 116.2c-5.2 3-11.2 4.2-17.1 3.4l-19.5-2.4-2.8 19.4c-5.4 37.9-38.4 66.5-76.7 66.5-38.3 0-71.3-28.6-76.7-66.5l-2.8-19.5-19.5 2.5a27.7 27.7 0 0 1-17.1-3.5c-8.7-5-14.1-14.3-14.1-24.4 0-10.6 5.9-19.4 14.6-23.8h231.3c8.8 4.5 14.6 13.3 14.6 23.8-.1 10.2-5.5 19.6-14.2 24.5zM464 400a48 48 0 1 0 96 0 48 48 0 1 0-96 0z"></path></svg>
                        </h2>
                        <p class="ServicesCard--P-Tag"> The
                            <span>Digital Impacts</span>
                            have compiled a list of the best digital marketing companies in the world.
                        </p>
                    </card>
                </div>


                <div className="services-cards">
                    <card className="services--card1">
                        <h3>Graphic Designing</h3>
                        <h2>
                            <svg stroke="currentColor" fill="none" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M6 7C5.44772 7 5 7.44772 5 8C5 8.55228 5.44772 9 6 9C6.55228 9 7 8.55228 7 8C7 7.44772 6.55228 7 6 7Z" fill="currentColor"></path><path d="M17 8C17 7.44772 17.4477 7 18 7C18.5523 7 19 7.44772 19 8C19 8.55228 18.5523 9 18 9C17.4477 9 17 8.55228 17 8Z" fill="currentColor"></path><path d="M6 11C5.44772 11 5 11.4477 5 12C5 12.5523 5.44772 13 6 13C6.55228 13 7 12.5523 7 12C7 11.4477 6.55228 11 6 11Z" fill="currentColor"></path><path d="M17 12C17 11.4477 17.4477 11 18 11C18.5523 11 19 11.4477 19 12C19 12.5523 18.5523 13 18 13C17.4477 13 17 12.5523 17 12Z" fill="currentColor"></path><path d="M6 15C5.44772 15 5 15.4477 5 16C5 16.5523 5.44772 17 6 17C6.55228 17 7 16.5523 7 16C7 15.4477 6.55228 15 6 15Z" fill="currentColor"></path><path d="M17 16C17 15.4477 17.4477 15 18 15C18.5523 15 19 15.4477 19 16C19 16.5523 18.5523 17 18 17C17.4477 17 17 16.5523 17 16Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M4 3C2.34315 3 1 4.34315 1 6V18C1 19.6569 2.34315 21 4 21H20C21.6569 21 23 19.6569 23 18V6C23 4.34315 21.6569 3 20 3H4ZM20 5H4C3.44772 5 3 5.44772 3 6V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V6C21 5.44772 20.5523 5 20 5Z" fill="currentColor"></path></svg>
                        </h2>
                        <p class="ServicesCard--P-Tag"> The
                            <span>Digital Impacts</span>
                            have compiled a list of the best digital marketing companies in the world.
                        </p>
                    </card>
                </div>

                <div className="services-cards">
                    <card className="services--card1">
                        <h3>Content Writter</h3>
                        <h2>
                            <svg stroke="currentColor" fill="currentColor" stroke-width="0" version="1.1" viewBox="0 0 17 17" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><g></g><path d="M11.667 0h-8.651v1.984h-0.516c-0.827 0-1.5 0.673-1.5 1.5v8.588l2.521 4.956 2.464-4.959v-8.585c0-0.827-0.673-1.5-1.5-1.5h-0.469v-0.984h6.984v5h5v10h-11.5v1h12.5v-11.692l-5.333-5.308zM3.908 14.002h-0.804l-1.104-2.17v-5.848h1v6.027h1v-6.027h0.984v5.851l-1.076 2.167zM4.984 3.484v1.5h-2.984v-1.5c0-0.275 0.225-0.5 0.5-0.5h1.984c0.276 0 0.5 0.225 0.5 0.5zM12 1.742l3.273 3.258h-3.273v-3.258z"></path></svg>
                        </h2>
                        <p class="ServicesCard--P-Tag"> The
                            <span>Digital Impacts</span>
                            have compiled a list of the best digital marketing companies in the world.
                        </p>
                    </card>
                </div>

            </div>


            {/* lower cards */}


            <div className="services-cards">

                <div className="services-cards">
                    <card className="services--card1">
                        <h3>Content Writter</h3>
                        <h2>
                            <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M864 736c0-111.6-65.4-208-160-252.9V317.3c0-15.1-5.3-29.7-15.1-41.2L536.5 95.4C530.1 87.8 521 84 512 84s-18.1 3.8-24.5 11.4L335.1 276.1a63.97 63.97 0 0 0-15.1 41.2v165.8C225.4 528 160 624.4 160 736h156.5c-2.3 7.2-3.5 15-3.5 23.8 0 22.1 7.6 43.7 21.4 60.8a97.2 97.2 0 0 0 43.1 30.6c23.1 54 75.6 88.8 134.5 88.8 29.1 0 57.3-8.6 81.4-24.8 23.6-15.8 41.9-37.9 53-64a97 97 0 0 0 43.1-30.5 97.52 97.52 0 0 0 21.4-60.8c0-8.4-1.1-16.4-3.1-23.8H864zM762.3 621.4c9.4 14.6 17 30.3 22.5 46.6H700V558.7a211.6 211.6 0 0 1 62.3 62.7zM388 483.1V318.8l124-147 124 147V668H388V483.1zM239.2 668c5.5-16.3 13.1-32 22.5-46.6 16.3-25.2 37.5-46.5 62.3-62.7V668h-84.8zm388.9 116.2c-5.2 3-11.2 4.2-17.1 3.4l-19.5-2.4-2.8 19.4c-5.4 37.9-38.4 66.5-76.7 66.5-38.3 0-71.3-28.6-76.7-66.5l-2.8-19.5-19.5 2.5a27.7 27.7 0 0 1-17.1-3.5c-8.7-5-14.1-14.3-14.1-24.4 0-10.6 5.9-19.4 14.6-23.8h231.3c8.8 4.5 14.6 13.3 14.6 23.8-.1 10.2-5.5 19.6-14.2 24.5zM464 400a48 48 0 1 0 96 0 48 48 0 1 0-96 0z"></path></svg>
                        </h2>
                        <p class="ServicesCard--P-Tag"> The
                            <span>Digital Impacts</span>
                            have compiled a list of the best digital marketing companies in the world.
                        </p>
                    </card>
                </div>


                <div className="services-cards">
                    <card className="services--card1">
                        <h3>Graphic Designing</h3>
                        <h2>
                            <svg stroke="currentColor" fill="none" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M6 7C5.44772 7 5 7.44772 5 8C5 8.55228 5.44772 9 6 9C6.55228 9 7 8.55228 7 8C7 7.44772 6.55228 7 6 7Z" fill="currentColor"></path><path d="M17 8C17 7.44772 17.4477 7 18 7C18.5523 7 19 7.44772 19 8C19 8.55228 18.5523 9 18 9C17.4477 9 17 8.55228 17 8Z" fill="currentColor"></path><path d="M6 11C5.44772 11 5 11.4477 5 12C5 12.5523 5.44772 13 6 13C6.55228 13 7 12.5523 7 12C7 11.4477 6.55228 11 6 11Z" fill="currentColor"></path><path d="M17 12C17 11.4477 17.4477 11 18 11C18.5523 11 19 11.4477 19 12C19 12.5523 18.5523 13 18 13C17.4477 13 17 12.5523 17 12Z" fill="currentColor"></path><path d="M6 15C5.44772 15 5 15.4477 5 16C5 16.5523 5.44772 17 6 17C6.55228 17 7 16.5523 7 16C7 15.4477 6.55228 15 6 15Z" fill="currentColor"></path><path d="M17 16C17 15.4477 17.4477 15 18 15C18.5523 15 19 15.4477 19 16C19 16.5523 18.5523 17 18 17C17.4477 17 17 16.5523 17 16Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M4 3C2.34315 3 1 4.34315 1 6V18C1 19.6569 2.34315 21 4 21H20C21.6569 21 23 19.6569 23 18V6C23 4.34315 21.6569 3 20 3H4ZM20 5H4C3.44772 5 3 5.44772 3 6V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V6C21 5.44772 20.5523 5 20 5Z" fill="currentColor"></path></svg>
                        </h2>
                        <p class="ServicesCard--P-Tag"> The
                            <span>Digital Impacts</span>
                            have compiled a list of the best digital marketing companies in the world.
                        </p>
                    </card>
                </div>

                <div className="services-cards">
                    <card className="services--card1">
                        <h3> SEO </h3>
                        <h2>
                            <svg stroke="currentColor" fill="currentColor" stroke-width="0" version="1.1" viewBox="0 0 17 17" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><g></g><path d="M11.667 0h-8.651v1.984h-0.516c-0.827 0-1.5 0.673-1.5 1.5v8.588l2.521 4.956 2.464-4.959v-8.585c0-0.827-0.673-1.5-1.5-1.5h-0.469v-0.984h6.984v5h5v10h-11.5v1h12.5v-11.692l-5.333-5.308zM3.908 14.002h-0.804l-1.104-2.17v-5.848h1v6.027h1v-6.027h0.984v5.851l-1.076 2.167zM4.984 3.484v1.5h-2.984v-1.5c0-0.275 0.225-0.5 0.5-0.5h1.984c0.276 0 0.5 0.225 0.5 0.5zM12 1.742l3.273 3.258h-3.273v-3.258z"></path></svg>
                        </h2>
                        <p class="ServicesCard--P-Tag"> The
                            <span>Digital Impacts</span>
                            have compiled a list of the best digital marketing companies in the world.
                        </p>
                    </card>
                </div>

            </div>
            {/* pics */}

            <div className="heading">
                <h1 className="services-heading">Industries we
                    <br />
                    <span>Work with</span>
                </h1>
                <p className="services-parah">
                    we work as a technology partner for various
                    <br />
                    Our expertise can be applied to the spacific demands
                    <br />
                    and nuances in your industry
                </p>
            </div>

            <section className="industries">

                <div className="card">
                    <img src={img1} alt="" height={200} width={200} />
                    <h3>REAL ESTATE</h3>
                </div>

                <div className="card">
                    <img src={img2} alt="" height={200} width={200} />
                    <h3>EDUCATION</h3>
                </div>

                <div className="card">
                    <img src={img3} alt="" height={200} width={200} />
                    <h3>COMMERCE</h3>
                </div>


                <div className="card">
                    <img src={img4} alt="" height={200} width={200} />
                    <h3>HOSPITALITY</h3>
                </div>


                <div className="card">
                    <img src={img5} alt="" height={200} width={200} />
                    <h3>HEALTHCARE</h3>
                </div>


                <div className="card">
                    <img src={img6} alt="" height={200} width={200} />
                    <h3>FINTECH</h3>
                </div>

            </section>


            {/* blue footer  */}


            <footer className="footer-services">

                <div className="footer-container">

                    <div className="footer-box">
                        <h3>COMPANY</h3>

                        <ul className="footer-list">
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

                        <ul className="footer-list">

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

                        <ul className="footer-list3">
                            <li> <a href="#">portfolio</a></li>
                            <li> <a href="#">Terms of Services</a></li>
                            <li> <a href="#">Help & FAQ</a></li>
                            <li> <a href="#">Contact Us</a></li>
                            <li> <a href="#">Site Map</a></li>
                        </ul>

                        <button className="follow-btn">Follow Us</button>

                        <div className="social-icon">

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
                        <img src={flagusa} alt="usa-flag" className="services--img"/>
                        <h4>USA :</h4>
                        <p>1st Avenue, SW, Hickory,NC,&nbsp:USA</p>
                        <p>Email: info@thedigitalimpacts.com</p>

                    </div>


                    <div className="img2">
                        <img src={flaguk} alt="usa-flag" className="services--img" />
                        <h4>UK :</h4>
                        <p>Oldham Greater Manchester, United&nbsp:Kingdom</p>
                        <p>Email: info@thedigitalimpacts.com</p>
                    </div>


                    <div className="img3">
                        <img src={flagcanada} alt="usa-flag" className="services--img" />
                        <h4>CANADA :</h4>
                        <p>92 Avenue, Surrey, BC, Canada</p>
                        <p>Email: info@thedigitalimpacts.com</p>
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
export default Services;