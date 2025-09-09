import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretRight, faInfo } from '@fortawesome/free-solid-svg-icons';
import '../styles/Banner.css';
import axios from 'axios';
import TrailerModal from './TrailerModal.js';

function Banner({}) {
    const [topAnime, setTopAnime] = useState([]);
    const [bannerAnime, setBannerAnime] = useState(null);
    const [trailerUrl, setTrailerUrl] = useState('');
    const [error, setError] = useState('');

    const GetTopAnime = async () => {
        try {
            // Updated API call to include a limit of 3.
            const res = await axios.get('https://api.jikan.moe/v4/top/anime?limit=3');
            setTopAnime(res.data.data.slice(0, 3));
            setBannerAnime(res.data.data[Math.floor(Math.random() * 3)]);
            setError(''); 
        } catch (error) {
            console.error('Error fetching top anime:', error);
            setError('Failed to load banner. Please try again later.');
        }
    };

    const handlePlayClick = async (animeId) => {
        try {
            const res = await axios.get(`https://api.jikan.moe/v4/anime/${animeId}/videos`);
            const promo = res.data.data.promo.find(p => p.trailer?.embed_url);
            if (promo && promo.trailer) {
                setTrailerUrl(promo.trailer.embed_url);
                setError(''); 
            } else {
                setError('Sorry, no video preview available.');
            }
        } catch (error) {
            console.error('Error fetching video:', error);
            setError('Failed to load video. Please try again later.');
        }
    };

    const handleSubscribeClick = () => {
        setError('Subscription feature not yet implemented.');
    };

    const closeTrailer = () => {
        setTrailerUrl('');
        setError('');
    };

    useEffect(() => {
        GetTopAnime();
    }, []);

    const truncate = (str, n) => {
        return str?.length > n ? str.substr(0, n - 1) + '...' : str;
    };

    if (error) {
      return (
        <div className="banner" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
          <h1 className="text-white text-3xl font-bold">{error}</h1>
        </div>
      );
    }
    
    if (!bannerAnime) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <div className="banner"
                style={{
                    backgroundSize: 'cover',
                    backgroundImage: `url(${bannerAnime.images.jpg.large_image_url})`,
                    backgroundPosition: 'center top',
                }}
            >
                <div className="banner__contents">
                    <h1 className="banner__title">
                        {bannerAnime.title}
                    </h1>
                    <div className="banner__buttons">
                        <button className="banner__btn banner__btn-left" onClick={() => handlePlayClick(bannerAnime.mal_id)}>
                            <FontAwesomeIcon icon={faCaretRight} /> Play
                        </button>
                        <button className="banner__btn banner__btn-right" onClick={handleSubscribeClick}>
                            <FontAwesomeIcon icon={faInfo} /> Subscribe
                        </button>
                    </div>
                    <h1 className="banner__synopsis">
                        {truncate(bannerAnime.synopsis, 150)}
                    </h1>
                </div>
                <div className="banner--fadeBottom" />
            </div>

            
            <TrailerModal trailerUrl={trailerUrl} onClose={closeTrailer} />
        </>
    );
}

export default Banner;