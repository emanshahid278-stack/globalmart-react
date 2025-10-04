import "./Navbar.css";
import {useCart} from "../context/CartContext";
import {Link, useNavigate} from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";


function Navbar () {
    const {cartItems} = useCart();
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); 
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login"); 
  };

    return(
         <nav className="navbar">
            <div className="logo-container">
                <img src={logo} alt="GlobalMart Logo" height="50" />
                <span className="logo-text">GlobalMart</span>
            </div>
            <ul className="nav-links">
                <li><Link to ="/">Home</Link></li>
                <li><Link to ="/">Shop</Link></li>
                <li><Link to="/cart">Cart ({cartItems.length})</Link></li>
                <li><Link to ="/">Contact</Link></li>

                {!isLoggedIn ? (
                    <>
                    <li><Link to="/login">Login</Link></li>
                    <li><Link to="/register">Register</Link></li>
                    </>
                ) : (
                    <li><button onClick={handleLogout} className="btn">Logout</button></li>
                )}  
            </ul>
        </nav>
    );
}

export default Navbar;