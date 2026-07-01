import React, { useState } from 'react';
import HomePage from './components/HomePage';
import RegionPage from './components/RegionPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentRegion, setCurrentRegion] = useState({ name: 'Naivasha' });

  const regions = ['Naivasha', 'Nakuru', 'Kinangop', 'Kiambu'];
  const currentIndex = regions.indexOf(currentRegion.name);

  const handleRegionSelect = (region) => {
    setCurrentRegion(region);
    setCurrentPage('region');
  };

  const handleBack = () => {
    if (currentIndex > 0) setCurrentRegion({ name: regions[currentIndex - 1] });
    else setCurrentPage('home'); // Go home if on first region
  };

    const handleNext = () => {
    if (currentIndex < regions.length - 1) {
      setCurrentRegion({ name: regions[currentIndex + 1] });
    } else {
      setCurrentRegion({ name: regions[0] }); // Wraps back to the first city
    }
  };

  return (
    <div>
      {currentPage === 'home' && <HomePage onRegionSelect={handleRegionSelect} />}
      {currentPage === 'region' && (
        <RegionPage 
          region={currentRegion} 
          onBack={handleBack} 
          onNext={handleNext} 
          onHome={() => setCurrentPage('home')} 
        />
      )}
    </div>
  );
}
export default App;