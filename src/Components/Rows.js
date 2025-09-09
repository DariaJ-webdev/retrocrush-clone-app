import React from "react";
import Row from "./Row"; 
import '../styles/Rows.css';


const Rows = () => {
  // Genre labels for display only — not used for filtering
  const genreLabels = ["Action", "Isekai", "Romance", "Comedy"];

  // Shared endpoint for top anime
  const sharedFetchUrl = "https://api.jikan.moe/v4/top/anime?limit=5";
  

  return (
    <div>
      {genreLabels.map((title) => (
        <Row key={title} title={title} fetchUrl={sharedFetchUrl} />
      ))}
    </div>
  );
};

export default Rows;
