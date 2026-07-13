import { Link } from "react-router-dom";
import Logo from "./../../assets/Images/LOGO-Subtract.svg";
import "./style.css";
import { useState } from "react";

const Header = () => {
  const [menu, setMenu] = useState ("close");

  const menuToggle = () => {
     setMenu((prev) => (prev === "open" ? "close" : "open"));
  }
  return (
    <>
      <header className="headerSection" id="header">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 col-6">
              <Link to="/">
                <img
                  alt="logo"
                  className="max-width wow animate__animated animate__rubberBand"
                  src={Logo}
                />
              </Link>
            </div>
            <div className="col-md-6 col-6">
              <div className="mob-none">
                <div className="d-flex gap-4 f-20 w-500 f-white justify-content-end">
                  <Link to="/#casinoList">Casino List</Link>
                  <Link to="/#comparisonSec">Comparison Table</Link>
                  <Link to="/#Offers">Offers</Link>
                  <Link to="/#tips">Tips</Link>
                  <Link to="/#faq">FAQ</Link>
                </div>
              </div>
              <div className="desk-none tex-end ">
                <div className="boxMenu" onClick={menuToggle}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Menu */}
      <div className={`mobileMenu ${menu}`} id="mobileMenu">
        <span className="closeBtn" id="closeMenu" onClick={menuToggle}>
          &times;
        </span>
        <Link to="/#casinoList" onClick={menuToggle}>Casino List</Link>
        <Link to="/#comparisonSec" onClick={menuToggle}>Comparison Table</Link>
        <Link to="/#Offers" onClick={menuToggle}>Offers</Link>
        <Link to="/#tips" onClick={menuToggle}>Tips</Link>
        <Link to="/#faq" onClick={menuToggle}>FAQ</Link>
      </div>
    </>
  );
};

export default Header;
