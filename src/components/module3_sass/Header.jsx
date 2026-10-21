import react from 'react';

const Header = () => {
    return (
        <header className="header">

            <nav className="navbar">
                <div className="logo">
                    <img src="./public/module3_sass/Logo.png" alt="Nexcent logo" />
                </div>

                <ul className="nav-links">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Service</a></li>
                    <li><a href="#">Feature</a></li>
                    <li><a href="#">Product</a></li>
                    <li><a href="#">Testimonial</a></li>
                    <li><a href="#">FAQ</a></li>
                </ul>

                <div className="nav-buttons">
                    <button className="login-btn">Login</button>
                    <button className="signup-btn">Sign up</button>
                </div>
            </nav>

            <div className="hero">
                <div className="hero-content">
                    <div className="hero-title">
                        Lessons and insights
                        <span>from 8 years</span>
                    </div>

                    <div className="hero-subtitle">
                        Where to grow your business as a photographer: site or social media?
                    </div>

                    <button className="register-btn">Register</button>
                </div>

                <img className="hero-image"
                    src="./public/module3_sass/Illustration.png"
                    alt="Illustration" />
            </div>

        </header>

    )
}
export default Header;
