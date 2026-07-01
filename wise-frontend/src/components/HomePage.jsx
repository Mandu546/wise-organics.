import React from 'react';
import { FaSearch, FaCog, FaUser } from 'react-icons/fa';
import Footer from './Footer';

const regions = [
  { id: 1, name: 'Naivasha', image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=400&q=80' },
  { id: 2, name: 'Nakuru', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80' },
  { id: 3, name: 'Kinangop', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&q=80' },
  { id: 4, name: 'Kiambu', image: 'https://images.unsplash.com/photo-1506157788526-a10c185e502f?w=400&q=80' },
];

export default function HomePage({ onRegionSelect }) {
  return (
    <div className="min-h-screen bg-wise-light flex flex-col">
      
      {/* NAV ROW 1: Home Page is the start, so we use a simplified Title */}
      <div className="flex justify-center items-center px-4 pt-8 pb-2 bg-wise-light">
        <h1 className="text-3xl font-light text-wise-dark tracking-wide">Wise Organics</h1>
      </div>

      {/* NAV ROW 2: Search, Settings, Profile */}
      <div className="sticky top-0 z-40 bg-white shadow-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between gap-4">
        <div className="w-10"></div> {/* Spacer to balance the layout */}
        <div className="flex-1 max-w-2xl mx-auto">
          <div className="relative w-full">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FaSearch /></span>
            <input type="text" placeholder="Search destinations..." className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-wise-dark" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-wise-dark"><FaCog size={20} /></button>
          <button className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-wise-dark"><FaUser size={18} /></button>
        </div>
      </div>

      {/* HERO BANNER */}
      <div className="max-w-6xl mx-auto w-full px-4 mt-6">
        <div className="bg-wise-dark text-white rounded-3xl p-10 md:p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Kenya Organic Produce</h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto font-light">Discover amazing organic products, buy from trusted local farmers.</p>
        </div>
      </div>

      {/* LOCATIONS GRID */}
      <div className="max-w-6xl mx-auto w-full px-4 py-8 flex-1">
        <h3 className="text-xl font-bold text-wise-dark mb-6">Popular Locations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {regions.map((region) => (
            <div key={region.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition cursor-pointer border border-gray-100" onClick={() => onRegionSelect(region)}>
              <img src={region.image} alt={region.name} className="w-full h-44 object-cover" />
              <div className="p-4 flex justify-between items-center">
                <h4 className="font-medium text-gray-800">{region.name}</h4>
                <button className="bg-wise-dark text-white px-4 py-1.5 rounded-full text-xs font-medium hover:opacity-90 transition">Shop</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}