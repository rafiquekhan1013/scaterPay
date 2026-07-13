import Header from "../../components/Header/Header";
import Star from "./../../assets/Images/star.svg";
import BonusGift from "./../../assets/Images/bonusIcon-yellow.svg";
import "./style.css";
import { Link } from "react-router-dom";
import { Accordion } from "react-bootstrap";
import Footer from "../../components/Footer/Footer";
import { useState, useEffect } from "react";
import { fetchOperators, getOperatorLogo, formatRating, type Operator } from "../../services/api";

const Home = () => {
  const [operators, setOperators] = useState<Operator[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOperators = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchOperators();
        setOperators(data);
      } catch (err) {
        console.error("Error loading operators:", err);
        setError(err instanceof Error ? err.message : "Failed to load operators");
      } finally {
        setLoading(false);
      }
    };

    loadOperators();
  }, []);

  return (
    <>
      <Header />
      <section className="heroSection  pt-120 pb-20">
        <div className="container">
          <h1 className="f-white f-74 w-700 text-center mt-50 wow animate__animated animate__fadeInUp">
            Discover The Best
            <br /> Online Casinos
          </h1>
          <p className="f-white w-400 f-22 text-center wow animate__animated animate__fadeInDown">
            Find and compare the top-rated casinos for a next-level gambling
            experience.
          </p>
        </div>
      </section>
      <section id="casinoList" className="cardBoxes pt-40">
        <h2 className="f-50 w-700 f-white mb-50 text-center">Casino List</h2>
        <div className="container">
          {loading && (
            <div className="text-center f-white f-20 mb-30">
              Loading operators...
            </div>
          )}
          {error && (
            <div className="text-center f-white f-20 mb-30" style={{ color: '#ff6b6b' }}>
              Error: {error}
            </div>
          )}
          {!loading && !error && operators.length === 0 && (
            <div className="text-center f-white f-20 mb-30">
              No operators found.
            </div>
          )}
          {!loading && !error && operators.map((operator, index) => (
            <div key={operator.id} className="boxContainer-box-border mb-30 bR-16">
              <div className={`boxContainer wow animate__animated animate__backInUp`}>
                <div className="leftGrid">
                  <img 
                    src={getOperatorLogo(operator)} 
                    alt={operator.name} 
                    className="imgBox"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/assets/Images/LOGO-Subtract.svg';
                    }}
                  />
                  <div className="titleSection">
                    <p
                      className="boxTitile f-32 w-500 mb-0"
                      style={{ textTransform: "capitalize" }}
                    >
                      {operator.name}
                    </p>
                  </div>
                  <div className="rating">
                    <p className="f-16 w-400">Next Score</p>
                    <p>
                      <img src={Star} alt="star" className="starImg" />
                    </p>
                    <p className="f-16 w-400">
                      {operator.rating !== null && operator.rating !== undefined
                        ? formatRating(operator.rating)
                        : 'N/A'}
                    </p>
                  </div>
                </div>
                <div className="rightGrid">
                  <div className="rightPara">
                    <div className="rightParaSec">
                      <div className="paraTextWidth">
                        <p className="getPara f-17 w-400">
                          {operator.description || operator.shortDescription || 'No description available.'}
                        </p>
                      </div>
                      <div className="rightButton">
                        <a
                          href={operator.affiliateUrl || '#'}
                          className="btn-play f-black f-18 w-600"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Play Now
                        </a>
                      </div>
                    </div>
                    <div className="knownPara">
                      <div className="titlwxKnown">
                        <p className="f-16 w-400 mb-0">KNOWN FOR: </p>
                      </div>
                      <div className="gameInfo text-right">
                        <p className="f-16 w-400 mb-0">
                          {operator.shortDescription || 'Premium gaming experience'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* 
          <div className="boxContainer-box-border mb-30 bR-16">
          <div className="boxContainer  wow animate__animated animate__backInUp">
            <div className="leftGrid">
              <img
                src={BetMGM}
                alt="logo"
                className="imgBox"
              />
              <div className="titleSection">
                <p
                  className="boxTitile f-32 w-500 mb-0"
                  style={{textTransform : "capitalize"}}
                >
                  LeoVegas
                </p>
              </div>
              <div className="rating">
                <p className="f-16 w-400">Next Score</p>
                <p>
                  <img
                    src={Star}
                    alt="star"
                    className="starImg"
                  />
                </p>
                <p className="f-16 w-400">4.4 / 5.0</p>
              </div>
            </div>
            <div className="rightGrid">
              <div className="rightPara">
                <div className="rightParaSec">
                  <div className="paraTextWidth">
                    <p className="getPara f-16 w-600 f-white">
                      One of the world's most decorated online casinos is now
                      live in Ontario! Winning numerous awards in 2023, LeoVegas
                      offers a multitude of leading slots and table games.
                    </p>
                  </div>
                  <div className="rightButton">
                    <a
                      href="https://ntrfr.leovegas.com/redirect.aspx?pid=3774739&lpid=1593&bid=18320"
                      className="btn-play f-black f-18 w-600"
                    >
                      Play Now
                    </a>
                  </div>
                </div>
                <div className="knownPara">
                  <div className="titlwxKnown">
                    <p className="f-16 w-400 mb-0">KNOWN FOR: </p>
                  </div>
                  <div className="gameInfo text-right">
                    <p className="f-14 w-600 mb-0">
                      Mobile-first design with top-tier slots
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
          <div className="boxContainer-box-border mb-30 bR-16">
          <div className="boxContainer  wow animate__animated animate__backInUp">
            <div className="leftGrid">
              <img
                src={BetMGM}
                alt="logo"
                className="imgBox"
              />
              <div className="titleSection">
                <p
                  className="boxTitile f-32 w-500 mb-0"
                  style={{textTransform : "capitalize"}}
                >
                  NorthStar Bets
                </p>
              </div>
              <div className="rating">
                <p className="f-16 w-400">Next Score</p>
                <p>
                  <img
                    src={Star}
                    alt="star"
                    className="starImg"
                  />
                </p>
                <p className="f-16 w-400">3.9 / 5.0</p>
              </div>
            </div>
            <div className="rightGrid">
              <div className="rightPara">
                <div className="rightParaSec">
                  <div className="paraTextWidth">
                    <p className="getPara f-16 w-600 f-white">
                      Built in Canada for Ontario, NorthStar Bets combines top
                      casino games, a streamlined layout, and locally focused
                      editorial content that brings context and insight to the
                      player experience.
                    </p>
                  </div>
                  <div className="rightButton">
                    <a
                      href="https://online.northstarbets.ca/promoRedirect?key=ej0xMzU1MjkwOCZsPTEzNTI0NTgxJnA9MjgxMjM%3D"
                      className="btn-play f-black f-18 w-600"
                    >
                      Play Now
                    </a>
                  </div>
                </div>
                <div className="knownPara">
                  <div className="titlwxKnown">
                    <p className="f-16 w-400 mb-0">KNOWN FOR: </p>
                  </div>
                  <div className="gameInfo text-right">
                    <p className="f-14 w-600 mb-0">
                      Ontario-focused tables and local support
                    </p>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div> */}
          <div className="pt-30 text-center">
            <Link
              to="/"
              className="bg-play f-18 w-600 f-poppins pt-15 pb-15 pl-30 pr-30 bR-40 f-black"
            >
              View More
            </Link>
          </div>
        </div>
      </section>
      <section id="comparisonSec" className="comparisonSec mb-30 pt-30">
        <h2 className="f-50 w-700 f-white mb-50 text-center">
          Casino Comparison
        </h2>
        <div className="container">
          <div className="table-responsive border-gradient bR-16">
            <table className="table table-bordered table-striped mb-0 bb-0">
              <thead className="table-dark">
                <tr>
                  <th>Feature</th>
                  <th className="text-center">Casino</th>
                  <th className="text-center">Live Games</th>
                  <th className="text-center">Mobile Compatible</th>
                  <th className="text-center">Payout</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Bonus</td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                </tr>
                <tr>
                  <td>Live Games</td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                </tr>
                <tr>
                  <td>Mobile Compatible</td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                  <td className="text-center">
                    <img src={BonusGift} alt="gift" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section id="Offers" className="Offers mb-30 pt-30">
        <h2 className="f-50 w-700 f-white mb-70 text-center">Offers</h2>
        <div className="container f-black">
          <div className="row ga-2">
            <div className="col-12 mb-30 col-md-4 text-center ">
              <div className="boxContainer-box-border  bR-16">
                <div className="boxContainer-box pt-30 pb-50 pl-20 pr-20">
                  <h3 className="f-64 w-600">100%</h3>
                  <h4 className="f-50 w-500 pb-50">Up to 5200</h4>
                  <Link
                    to="/"
                    className="bg-play f-18 w-600 f-poppins pt-15 pb-15 pl-30 pr-30 bR-40 f-black"
                  >
                    Claim Bonus
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-12 mb-30 col-md-4 text-center ">
              <div className="boxContainer-box-border bR-16">
                <div className="boxContainer-box pt-30 pb-50 pl-20 pr-20">
                  <h3 className="f-64 w-600">Up to</h3>
                  <h4 className="f-50 w-500 pb-50">500 Free</h4>
                  <Link
                    to="/"
                    className="bg-play f-18 w-600 f-poppins pt-15 pb-15 pl-30 pr-30 bR-40 f-black"
                  >
                    Claim Bonus
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-12 mb-30 col-md-4 text-center ">
              <div className="boxContainer-box-border bR-16">
                <div className="boxContainer-box pt-30 pb-50 pl-20 pr-20">
                  <h3 className="f-64 w-600">100%</h3>
                  <h4 className="f-50 w-500 pb-50">Up to 5200</h4>
                  <Link
                    to="/"
                    className="bg-play f-18 w-600 f-poppins pt-15 pb-15 pl-30 pr-30 bR-40 f-black"
                  >
                    Claim Bonus
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="tips" className="Offers mb-30 pt-30">
        <div className="container">
          <h2 className="f-50 w-700 f-white mb-70 text-center">
            Smart Strategies for the Modern Player
          </h2>
        </div>
        <div className="container f-black">
          <div className="row ga-2">
            <div className="col-12 mb-30 col-md-6">
              <div className="boxContainer-box-border  bR-16 ">
                <div className="boxContainer-box pt-30 pb-50 pl-30 pr-30">
                  <h3 className="f-24 w-500 mb-20">
                    Future-proof your bankroll with insights designed for
                    today’s fast-paced online casino world.
                  </h3>
                  <div className="divider border-solid bt-1 bb-0 br-0 bl-0 border-gradient pb-1 mb-20 mt-20"></div>
                  <h4 className="f-24 w-500">Sample Tips:</h4>
                  <ul className="sample-UL f-24 w-500">
                    <li>How AI Is Changing Casino Odds</li>
                    <li>Top Crypto Wallets for Instant Withdrawals</li>
                    <li>Avoiding Common Bonus Traps in 2025</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-12 mb-30 col-md-6">
              <div className="boxContainer-box-border  bR-16">
                <div className="boxContainer-box   pt-30 pb-50 pl-30 pr-30">
                  <h3 className="f-24 w-500 mb-20 ">
                    Future-proof your bankroll with insights designed for
                    today’s fast-paced online casino world.
                  </h3>
                  <div className="divider border-solid bt-1 bb-0 br-0 bl-0 border-gradient pb-1 mb-20 mt-20"></div>
                  <h4 className="f-24 w-500">Sample Tips:</h4>
                  <ul className="sample-UL f-24 w-500">
                    <li>How AI Is Changing Casino Odds</li>
                    <li>Top Crypto Wallets for Instant Withdrawals</li>
                    <li>Avoiding Common Bonus Traps in 2025</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="faq" className="Offers mb-70 pt-30">
        <div className="container f-black">
          <div className="boxContainer-box-border bR-30">
            <div className="boxContainer-box   pt-70 pb-50 pl-50 pr-50">
              <h2 className="f-50 w-700 f-white mb-50 text-center ">
                Got Questions? We’ve Got AI-
                <br />
                Powered Answers.
              </h2>
              <Accordion
                defaultActiveKey="0"
                className="bg-transparent bR-0 mb-20"
              >
                <Accordion.Item eventKey="0">
                  <Accordion.Header className="f-20 w-600">
                    Are these casinos secure and licensed?
                  </Accordion.Header>
                  <Accordion.Body className="f-16 w-400">
                    Yes—all platforms featured here are fully regulated and use
                    next-gen encryption protocols.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="1">
                  <Accordion.Header className="f-20 w-600">
                    Can I play with crypto?
                  </Accordion.Header>
                  <Accordion.Body className="f-16 w-400">
                    no data
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="2">
                  <Accordion.Header className="f-20 w-600">
                    How are casinos ranked?
                  </Accordion.Header>
                  <Accordion.Body className="f-16 w-400">
                    no data
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header className="f-20 w-600">
                    What will happen when I’ve sent my application?
                  </Accordion.Header>
                  <Accordion.Body className="f-16 w-400">
                    no data
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="4">
                  <Accordion.Header className="f-20 w-600">
                    Can I get a free trial before I purchase?
                  </Accordion.Header>
                  <Accordion.Body className="f-16 w-400">
                    no data
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;
