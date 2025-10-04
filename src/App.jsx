import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartContext";

import "./components/ProductCard.css";
import "./components/ProductGrid.css";

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app-container" style={{ backgroundColor: "#6c7dad6b", minHeight: "100vh", padding: "20px" }}>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <ProductGrid />
                </>
              }
            />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;

