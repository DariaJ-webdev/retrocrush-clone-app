import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import TrailerModal from "./TrailerModal"; 

const Row = ({ title, animeList, loading, error }) => {
  const [selectedTrailerUrl, setSelectedTrailerUrl] = useState(null);

  const handleThumbnailClick = (trailerUrl) => {
    setSelectedTrailerUrl(trailerUrl);
  };

  const handleCloseModal = () => {
    setSelectedTrailerUrl(null);
  };

  return (
    <div className="row">
      <h2 className="Categ text-2xl font-bold mb-4">{title}</h2>

      {/* Spinner 
      {loading && (
        <div className="loading-container">
          <FontAwesomeIcon icon={faSpinner} spin size="2x" className="spinner" />
        </div>
      )} */}

      {loading && (
      <div style={{ textAlign: "center", padding: "1rem" }}>
      <FontAwesomeIcon icon={faSpinner} spin size="2x" />
      </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="text-white text-center font-bold text-lg p-4 w-full">
          {error}
        </div>
      )}

      {/* Thumbnails or Skeletons */}
      {!loading && !error && (
        <div className="row__images">
          {animeList && animeList.length > 0 ? (
            animeList.map((anime) => (
              <img
                key={anime.mal_id}
                className="row__image rounded-lg shadow-lg"
                src={anime.images?.jpg?.image_url}
                alt={anime.title}
                onClick={() => handleThumbnailClick(anime.trailer?.url)}
              />
            ))
          ) : (
            [...Array(5)].map((_, i) => (
              <div key={i} className="row__image skeleton" />
            ))
          )}
        </div>
      )}

      {/* Trailer Modal */}
      {selectedTrailerUrl && (
        <TrailerModal trailerUrl={selectedTrailerUrl} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Row;
