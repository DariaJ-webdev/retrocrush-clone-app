import React from 'react';
import '../styles/TrailerModal.css';



function TrailerModal({ trailerUrl, onClose }) {
    if (!trailerUrl) return null; 

    return (
        <div className="trailer-modal" onClick={onClose}>
            <div className="trailer-modal-content" onClick={e => e.stopPropagation()}>
                <iframe
                    width="100%"
                    height="100%"
                    src={trailerUrl}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    );
}

export default TrailerModal;