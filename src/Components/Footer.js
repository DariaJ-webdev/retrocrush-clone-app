import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faApple, faInstagram, faFacebookSquare, faTwitter, faPinterestSquare,} from '@fortawesome/free-brands-svg-icons';
import {  faTv, faFireFlameSimple } from '@fortawesome/free-solid-svg-icons';
import logo from '../assets/retrocrushLogo.png';
import '../styles/Footer.css';

function Footer() {
    return(
        <div className="footer__container">
            {/* Left side content */}
            <div className="footer__left-side">
                <h1 className="footer__left-side--title">Available Platforms</h1>
                <div className="footer__row footer__platform-links--external">
                    <ul>
                        <li>android</li>
                        <li>android Tv</li>
                        <li>samsung</li>
                        <li>vizio</li>
                        <li><FontAwesomeIcon icon={faApple}/>ios</li>
                        <li>fireTv</li>
                        <li>GoogleTv</li>

                    </ul>
                </div>
                <div className="footer__row footer__platform-links--internal">
                    <ul>
                        <li>About Us</li>
                        <li>Support & FAQ</li> 
                        <li>Terms of Use</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>
            </div>

            {/* Right side content */}
            <div className="footer__right-side">
                <img className="footer__logo" src={logo} alt="RetroCrush logo" />
                <div className="footer__socmedia--signature">
                    <ul>
                        <li><FontAwesomeIcon icon={faInstagram}/></li>
                        <li><FontAwesomeIcon icon={faFacebookSquare}/></li>
                        <li><FontAwesomeIcon icon={faTwitter} /></li>
                        <li><FontAwesomeIcon icon={faPinterestSquare}/></li>
                    </ul>
                </div>
                <div className="footer__copyright--signature"> © 2025 Cineverse. All Rights Reserved</div>
                <div className="footer__powered--signature"> Powered by<FontAwesomeIcon icon={faFireFlameSimple} style={{color: "#daa520",}} /><span className="bold">match</span>point</div>
            </div>
        </div>
    );
}

export default Footer