import react from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="company-info">
                <img
                    className="footer-logo"
                    src="./assets/Logo.svg"
                    alt="Nexcent logo"
                />

                <div className="company-info-text">
                    Copyright © 2020 Nexcent ltd.
                    <br />
                    All rights reserved
                </div>

                <img
                    className="social-links"
                    src="./assets/Social Links.svg"
                    alt="Social media links"
                />
            </div>

            <div className="footer-links">
                <div className="footer-column">
                    <div className="footer-column-title">Company</div>

                    <ul>
                        <li>About us</li>
                        <li>Blog</li>
                        <li>Contact us</li>
                        <li>Pricing</li>
                        <li>Testimonials</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <div className="footer-column-title">Support</div>

                    <ul>
                        <li>Help center</li>
                        <li>Terms of service</li>
                        <li>Legal</li>
                        <li>Privacy policy</li>
                        <li>Status</li>
                    </ul>
                </div>

                <div className="footer-column">
                    <div className="footer-column-title">Stay up to date</div>

                    <button className="email-button">
                        <span>Your email address</span>
                        <img src="./assets/Vector.svg" alt="Submit email" />
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default Footer;