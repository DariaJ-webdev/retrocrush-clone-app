import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faTowerBroadcast, faClapperboard, faTv, faGripVertical, faPlus, faMagnifyingGlass, faUserGear, faBarsStaggered, faAngleRight} from '@fortawesome/free-solid-svg-icons';
import React, { useState, useEffect } from 'react'
import '../styles/Nav.css';
import logo from '../assets/retrocrushLogo.png';
import { Link } from 'react-router-dom'

function Nav() { // Remove the prop here
  const [show, handleShow] = useState(false);
  const [isMenubarOpen, setIsMenubarOpen]  = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if(window.scrollY > 100) {
        handleShow(true);
      } 
      else handleShow(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleMenubarPanel = () => {
    setIsMenubarOpen(prevState => !prevState);
  };

return (
    <div className={`nav ${show ? "nav--scrolled" : ""}`}>
      <div className="nav__container">
        <div className="nav__logo-and-links">
          <img
            className="nav__logo"
            src={logo}
            alt="retrocrush logo"
          />
        </div>
        <div
          className="menubar"
          onClick={handleMenubarPanel}
        >
          <div className="wrapped__icons" >
          <FontAwesomeIcon icon={faAngleRight}/><FontAwesomeIcon icon={faBarsStaggered} className="flipped"/>
          </div>
        </div>
        <div className={`nav__links ${isMenubarOpen ? 'nav__links--open' : ''}`}>
          <Link to="/"><FontAwesomeIcon icon={faHouse} className="nav__icon" />Home</Link>
          <Link to="/Live TV"><FontAwesomeIcon icon={faTowerBroadcast} className="nav__icon"/>Live TV</Link>
          <Link to="/Movies"><FontAwesomeIcon icon={faClapperboard}className="nav__icon"/>Movies</Link>
          <Link to="/Shows"><FontAwesomeIcon icon={faTv} className="nav__icon" />Shows</Link>
          <Link to="/Genres"><FontAwesomeIcon icon={faGripVertical} className="nav__icon"/> Genres</Link>
          <Link to="/Watchlists"><FontAwesomeIcon icon={faPlus} className="nav__icon"/>Watchlists</Link>
          <Link to="/Find"><FontAwesomeIcon icon={faMagnifyingGlass} className="nav__icon"/>Find</Link>
          <Link to="/Sign In/Sign Up"><FontAwesomeIcon icon={faUserGear} className="nav_icon"/> Sign In/Sign Up</Link>
        </div>
      </div>
    </div>
);
}

export default Nav;