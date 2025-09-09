import './App.css';
import Nav from './Components/Nav';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Footer from './Components/Footer';
import Find from './Components/Find';
import Banner from './Components/Banner';
import Rows from './Components/Rows';
import React, {useState} from 'react';

function App() {
  const [showSearchBar, setShowSearchBar] = useState(false);

  const handleFindClick = () => {
    setShowSearchBar(true);
  };
   return (
    <Router>
      <div className="App">
         <Nav />
        
        <Routes>
          
          <Route path="/" element={
            <>
              <Banner />
              <Rows />
            </>
          } />
          
          <Route path="/Live TV" element={<div>Live Tv</div>} />
          <Route path="/Movies" element={<div>Movies</div>} />
          <Route path="/Shows" element={<div>Shows</div>} />
          <Route path="/Genres" element={<div>Genres</div>} />
          <Route path="/Watchlists" element={<div>Watchlists</div>} />
          <Route path="/Find" element={<Find/>} />
          <Route path="/Sign In/Sign Up" element={<div>Sign In / Sign Up</div>} />
          </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;