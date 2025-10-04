import './Hero.css';
import logo2 from "../assets/logo2.png";

function Hero() {
    // Function to scroll to products section
  const scrollToProducts = () => {
    const section = document.querySelector(".product-section");
    section.scrollIntoView({ behavior: "smooth" });
    };

    return(
    <section className="hero">
        <img src={logo2} alt="GlobalMart Logo" className="hero-logo" />
        <h1>Welcome to GlobalMart</h1>
        <p>Your one-stop shop for everything you need</p>
        {/* Add onClick for Shop Now */}
        <button className="btn" onClick={scrollToProducts}>Shop Now</button>
    </section>
   );
}

export default Hero;