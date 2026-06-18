import React from "react";
import image from '../../assets/logo.png'
import "./navbar.css"
import { Link } from "react-router-dom";
const Navbar = () => {
    return (
        <>
            <nav>
                <span className="logo-image">
                    <a href="home">
                        <img src={image} alt="logo" width={150} height={160}  />
                    </a>
                </span>

                <ul>
                    <li> <Link to="/">Home</Link></li>
                    <li> <Link to="/services">Services</Link></li>
                    <li>  <Link to="/about">About Us</Link></li>
                    <li> <Link to="/portfalio">Portfalio</Link></li>

                </ul>

                <button className="btn1"> Contact Us</button>
            </nav>

            <hr />


        </>
    )
}
export default Navbar;