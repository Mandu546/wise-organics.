import React, { useState, useEffect, useRef } from 'react';
import { FaArrowLeft, FaArrowRight, FaHome, FaCog, FaUser, FaSearch } from 'react-icons/fa';
import Footer from './Footer';
import { fetchProducts, fetchCategories } from '../services/api';

// A backup dictionary if your Admin panel icon field is empty
const DEFAULT_ICONS = {
  'Vegetables': '🥬', 'Fruits': '🍎', 'Dairy': '🥛', 'Honey': '🍯', 'Herbs': '🌿'
};

export default function RegionPage({ region, onBack, onNext, onHome }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); // Fetch from DB
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // Fetch products AND categories at the same time
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(region.name),
          fetchCategories()
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [region.name]);

  const uniqueCategories = [...new Set(products.map(p => p.category_name))];
  
  const scrollRefs = useRef({});
  useEffect(() => {
    uniqueCategories.forEach(cat => {
      scrollRefs.current[cat] = scrollRefs.current[cat] || React.createRef();
    });
  }, [uniqueCategories]);

  const scrollToCategory = (category) => {
    scrollRefs.current[category]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  // Filter the dynamically fetched categories
  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const productsByCategory = {};
  products.forEach(p => {
    if (!productsByCategory[p.category_name]) productsByCategory[p.category_name] = [];
    productsByCategory[p.category_name].push(p);
  });

  return (
    <div className="min-h-screen bg-wise-light relative flex flex-col">
      <div className="flex justify-between items-center px-4 py-4 bg-wise-light pt-6">
        <button onClick={onBack} className="p-2 hover:bg-gray-200 rounded-full text-wise-dark"><FaArrowLeft size={20} /></button>
        <h2 className="text-3xl font-light text-wise-dark capitalize tracking-wide">{region.name}</h2>
        <button onClick={onNext} className="p-2 hover:bg-gray-200 rounded-full text-wise-dark"><FaArrowRight size={20} /></button>
      </div>

      <div className="sticky top-0 z-40 bg-white shadow-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between gap-4">
        <button onClick={onHome} className="p-2 hover:bg-gray-100 rounded-full text-wise-dark"><FaHome size={22} /></button>
        <div className="flex-1 max-w-2xl mx-4">
          <div className="relative w-full">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><FaSearch /></span>
            <input type="text" placeholder="Search products, categories..." className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-wise-dark bg-gray-50 text-sm" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-full text-wise-dark"><FaCog size={20} /></button>
          <button className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-wise-dark"><FaUser size={18} /></button>
        </div>
      </div>

      {/* DYNAMIC SIDEBAR */}
      <div className={`hidden md:block absolute top-[180px] left-4 w-64 bg-white rounded-xl shadow-lg border border-gray-100 p-4 z-30`}>
        <div className="relative mb-4">
           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs"><FaSearch /></span>
           <input type="text" placeholder="Search categories..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-8 pr-2 py-1.5 text-sm rounded-md border border-gray-200 focus:outline-none focus:border-wise-dark bg-gray-50" />
        </div>
        <ul className="space-y-2 text-sm max-h-[400px] overflow-y-auto">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat) => (
              <li key={cat.id} className="flex items-center gap-3 px-2 py-1.5 hover:bg-wise-light rounded-lg cursor-pointer transition" onClick={() => scrollToCategory(cat.name)}>
                {/* Use the icon from DB, or fallback to the default emoji list */}
                <span className="text-lg">{cat.icon || DEFAULT_ICONS[cat.name] || '📦'}</span>
                <span className="font-medium text-gray-700">{cat.name}</span>
              </li>
            ))
          ) : (
            <li className="py-4 text-center text-gray-400 text-sm italic">No product found.</li>
          )}
        </ul>
      </div>

      <div className="flex-1 p-4 md:p-6 md:ml-72 max-w-6xl mx-auto space-y-10 pb-20 w-full">
        {loading && <div className="text-center py-20 text-gray-400 text-lg">Loading...</div>}
        
        {!loading && products.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg text-wise-dark font-semibold">No products in {region.name} yet.</p>
            <p className="text-sm mt-2">Add some in the Django Admin panel!</p>
          </div>
        )}

        {!loading && products.length > 0 && uniqueCategories.map((cat) => (
          <div key={cat} ref={scrollRefs.current[cat]} id={cat.toLowerCase()}>
            <h3 className="text-xl md:text-2xl font-bold text-wise-dark mb-4">{cat}</h3>
            <div className="flex overflow-x-auto gap-6 pb-4 scroll-smooth no-scrollbar">
              {productsByCategory[cat].map((product) => (
                <div key={product.id} className="min-w-[260px] md:min-w-[280px] bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden flex-shrink-0">
                  <img src={product.image || "https://images.unsplash.com/photo-1592924357228-91a24d0d4164?w=400&q=80"} alt={product.name} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <h4 className="font-bold text-gray-800 text-base">{product.name}</h4>
                    <p className="text-gray-500 text-xs mt-1 mb-2">{product.description || "Fresh from the farm"}</p>
                    <p className="text-wise-dark font-semibold text-sm mb-3">Ksh {product.price}/{product.unit || 'kg'}</p>
                    <button className="w-full bg-wise-dark text-white py-2 rounded-full text-sm font-medium hover:opacity-90 transition">View Product</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}