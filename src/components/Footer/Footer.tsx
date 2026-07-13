import { Link } from "react-router-dom";
import Logo from "./../../assets/Images/LOGO-Subtract.svg";
import Insta from "./../../assets/Images/insta.svg";
import Dribble from "./../../assets/Images/drible.svg";
import Twitter from "./../../assets/Images/twitter.svg";
import Youtube from "./../../assets/Images/youtube.svg";
import "./style.css";

const Footer = () => {
  return (
    <footer id="footer" className="pt-50 pb-0 mt-0">
      <div className="container text-center pb-40">
        <img src={Logo} alt="logo" className="mb-40" />
        <div className="footerNav d-flex justify-content-center align-items-center f-16 w-400 f-white gap-5">
          <Link to="/#casinoList">Casino List</Link>
          <Link to="/#comparisonSec">Comparison Table</Link>
          <Link to="/#Offers">Offers</Link>
          <Link to="/#tips">Tips</Link>
          <Link to="/#faq">FAQ</Link>
        </div>
      </div>
      <div className="footer-copy">
        <div className="container  border-solid bt-1 bb-0 br-0 bl-0 border-white  pt-20 pb-20">
          <div className="row">
            <div className="col-12 col-md-6">
              <span className="f-white f-14 w-400">
                © 2025 ScattersPay. All rights reserved
              </span>
            </div>
            <div className="col-12 col-md-6 d-flex justify-content-end gap-2">
              <Link to="/">
                <img src={Insta} alt="Insta" />
              </Link>
              <Link to="/">
                <img src={Dribble} alt="Insta" />
              </Link>
              <Link to="/">
                <img src={Twitter} alt="Twitter" />
              </Link>
              <Link to="/">
                <img src={Youtube} alt="Youtube" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
