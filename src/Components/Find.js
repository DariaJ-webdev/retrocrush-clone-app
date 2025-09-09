import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFireFlameCurved, faXmark } from '@fortawesome/free-solid-svg-icons';
import '../styles/Find.css';
import TrailerModal from './TrailerModal';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate

const API_URL = 'https://api.jikan.moe/v4';

const truncateSynopsis = (text, maxWords) => {
    if (!text) return '';
    const words = text.split(' ');
    if (words.length > maxWords) {
        return words.slice(0, maxWords).join(' ') + '...';
    }
    return text;
};

function Find() {
    const [animeName, setAnimeName] = useState('');
    const [animeData, setAnimeData] = useState(null);
    const [expandedSynopsisId, setExpandedSynopsisId] = useState(null);
    const [trailerUrl, setTrailerUrl] = useState('');
    const navigate = useNavigate(); // 2. Initialize the hook

    const findAnime = async () => {
        if (!animeName) return;
        try {
            const response = await fetch(`${API_URL}/anime?q=${animeName}`);
            const data = await response.json();
            setAnimeData(data.data);
            if (data.data.length === 0) {
                console.warn(`No matches for "${animeName}".`);
            }
        } catch (error) {
            console.error('OOPS!! Search for:"', animeName, '" failed:', error);
        }
    };

    const handleMoreClick = (id) => {
        setExpandedSynopsisId(id);
    };

    const handleCloseSynopsis = () => {
        setExpandedSynopsisId(null);
    };

    const handlePlayTrailer = async (animeId) => {
        try {
            const response = await fetch(`${API_URL}/anime/${animeId}/videos`);
            const data = await response.json();
            const promo = data.data.promo.find(p => p.trailer?.embed_url);
            if (promo && promo.trailer) {
                setTrailerUrl(promo.trailer.embed_url);
            } else {
                alert('No trailer available for this anime.');
            }
        } catch (error) {
            console.error('Error fetching trailer:', error);
            alert('Error fetching trailer.');
        }
    };

    const closeTrailer = () => {
        setTrailerUrl('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        findAnime();
    };

    const handleClearSearch = () => {
        setAnimeName('');
        setAnimeData(null);
        navigate('/'); // 3. Navigate to the home page
    };

    return (
        <div className="search__container">
            <div className="search-and-results-container">
                <form onSubmit={handleSubmit} className="search__form">
                    <div className="search-bar-wrapper">
                        <input
                            autoComplete="off"
                            type="text"
                            placeholder="Enter anime name..."
                            id="anime-name"
                            name="anime-name"
                            value={animeName}
                            onChange={(e) => setAnimeName(e.target.value)}
                            className="wide__search-bar"
                        />
                        {animeName && (
                            <FontAwesomeIcon
                                icon={faXmark}
                                className="clear__icon"
                                onClick={handleClearSearch}
                            />
                        )}
                    </div>
                    <button className="search__btn" type="submit">
                        <FontAwesomeIcon className="fire-search" icon={faFireFlameCurved} style={{ color: '#daa520' }} />
                        Power Search
                    </button>
                </form>

                <div className="anime-results-grid">
                    {animeData && animeData.length > 0 ? (
                        animeData.map(anime => (
                            <div key={anime.mal_id} className="anime-card">
                                <img src={anime.images.jpg.image_url} alt={anime.title} className="anime-image" />
                                <div className="anime-info">
                                    <h3 className="anime-title">{anime.title}</h3>
                                    <p className="anime-local-name">({anime.title_japanese})</p>
                                    {expandedSynopsisId === anime.mal_id ? (
                                        <div className="full-synopsis">
                                            <p className="full-synopsis-text">
                                                {anime.synopsis}
                                            </p>
                                            <button className="read-less-btn" onClick={handleCloseSynopsis}>
                                                Read Less
                                            </button>
                                        </div>
                                    ) : (
                                        <p className="anime-synopsis">
                                            {truncateSynopsis(anime.synopsis, 50)}
                                            {anime.synopsis && anime.synopsis.split(' ').length > 50 && (
                                                <span className="more-link" onClick={() => handleMoreClick(anime.mal_id)}> more</span>
                                            )}
                                        </p>
                                    )}
                                    <p className="anime-details">Type: {anime.type} | Episodes: {anime.episodes}</p>
                                    {/* Play Trailer Button */}
                                    <button
                                        className="play-trailer-btn"
                                        onClick={() => handlePlayTrailer(anime.mal_id)}
                                    >
                                        View Trailer
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="results">Search for an anime to see results.</p>
                    )}
                </div>
            </div>
            {trailerUrl && <TrailerModal trailerUrl={trailerUrl} onClose={closeTrailer} />}
        </div>
    );
}

export default Find;