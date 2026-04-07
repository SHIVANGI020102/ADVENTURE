import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './TravelPackages.css';

const TravelPackages = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [searchData, setSearchData] = useState({
    from: 'New Delhi',
    to: '',
    startDate: ''
  });
  // New state to hold the actively searched criteria
  const [activeSearch, setActiveSearch] = useState(null);
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filters, setFilters] = useState({
    duration: '',
    flights: '',
    budget: '',
    hotelCategory: '',
    cities: '',
    buyNowPayLater: false,
    themes: '',
    packageType: '',
    premium: false
  });

  const categories = [
    { id: 'all', name: 'ALL PACKAGES', count: 251 },
    { id: 'andaman', name: 'ANDAMAN', count: 28 },
    { id: 'kerala', name: 'KERALA', count: 17 },
    { id: 'goa', name: 'GOA', count: 38 },
    { id: 'kashmir', name: 'KASHMIR', count: 40 },
    { id: 'rajasthan', name: 'RAJASTHAN', count: 35 },
    { id: 'himachal', name: 'HIMACHAL', count: 32 },
    { id: 'uttarakhand', name: 'UTTARAKHAND', count: 28 },
    { id: 'sikkim', name: 'SIKKIM', count: 25 },
    { id: 'international', name: 'INTERNATIONAL', count: 48 },
    { id: 'south', name: 'SOUTH IN', count: 0 }
  ];

  const packages = [
    {
      id: 1,
      title: 'Epic Kerala - Mega Price Drop Sale',
      duration: '4N/5D',
      locations: ['2N Munnar', '1N Thekkady', '1N Alleppey'],
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80',
      price: 12999,
      originalPrice: 18999,
      category: 'kerala',
      inclusions: [
        'Intercity Car Transfers',
        'Airport Pickup & Drop',
        'Selected Meals',
        '3 Star Hotels & Houseboat',
        '6 Activities',
        '+2 more'
      ],
      moreOptions: 2
    },
    {
      id: 2,
      title: 'All-Inclusive 4N Holiday',
      subtitle: 'Goa',
      duration: '4N/5D',
      locations: ['4N Goa'],
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80',
      price: 15999,
      originalPrice: 22999,
      category: 'goa',
      inclusions: [
        '4 Star Hotel',
        '1 Activity',
        'Airport Pickup & Drop',
        '+2 more'
      ],
      moreOptions: 2
    },
    {
      id: 3,
      title: 'Andaman Bliss - Special Offer',
      duration: '5N/6D',
      locations: ['2N Port Blair', '2N Havelock', '1N Neil Island'],
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      price: 18999,
      originalPrice: 25999,
      category: 'andaman',
      inclusions: [
        'Flight Tickets',
        '3 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 3
    },
    {
      id: 4,
      title: 'Kashmir Paradise - Winter Special',
      duration: '6N/7D',
      locations: ['2N Srinagar', '2N Gulmarg', '2N Pahalgam'],
      image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=600&q=80',
      price: 21999,
      originalPrice: 29999,
      category: 'kashmir',
      inclusions: [
        'Flight Tickets',
        '4 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 1
    },
    {
      id: 5,
      title: 'Royal Rajasthan - Heritage Tour',
      duration: '5N/6D',
      locations: ['2N Jaipur', '2N Udaipur', '1N Jodhpur'],
      image: 'https://s7ap1.scene7.com/is/image/incredibleindia/hawa-mahal-jaipur-rajasthan-city-1-hero?qlt=82&ts=1742200253577',
      price: 24999,
      originalPrice: 32999,
      category: 'rajasthan',
      inclusions: [
        'Flight Tickets',
        '4 Star Heritage Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 6,
      title: 'Desert Safari - Jaisalmer Special',
      duration: '3N/4D',
      locations: ['3N Jaisalmer'],
      image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=600&q=80',
      price: 18999,
      originalPrice: 24999,
      category: 'rajasthan',
      inclusions: [
        'Train Tickets',
        'Desert Camps',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 1
    },
    {
      id: 7,
      title: 'Himalayan Adventure - Manali',
      duration: '4N/5D',
      locations: ['2N Manali', '2N Shimla'],
      image: 'https://media.audleytravel.com/-/media/images/home/indian-subcontinent/regional-guides/india-to-nepal-where-to-go-in-the-himalaya/istock_540840250_nepal_himalaya_mt_everest_3000x1000.jpg?q=60&w=1920&h=685',
      price: 17999,
      originalPrice: 23999,
      category: 'himachal',
      inclusions: [
        'Bus Transport',
        '3 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 8,
      title: 'Dharamshala Peace Retreat',
      duration: '3N/4D',
      locations: ['3N Dharamshala'],
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80',
      price: 14999,
      originalPrice: 19999,
      category: 'himachal',
      inclusions: [
        'Bus Transport',
        '3 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 1
    },
    {
      id: 9,
      title: 'Char Dham Yatra - Spiritual Journey',
      duration: '9N/10D',
      locations: ['3N Badrinath', '3N Kedarnath', '2N Gangotri', '1N Yamunotri'],
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNYKOg3d0yivuO1CZK06AiOCiFGmpS9Nx8Xg&s',
      price: 34999,
      originalPrice: 44999,
      category: 'uttarakhand',
      inclusions: [
        'All Transport',
        '3 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 3
    },
    {
      id: 10,
      title: 'Rishikesh Yoga & Adventure',
      duration: '4N/5D',
      locations: ['4N Rishikesh'],
      image: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/m_Rishikesh_tv_destination_img_2_l_664_996.jpg',
      price: 16999,
      originalPrice: 21999,
      category: 'uttarakhand',
      inclusions: [
        'Train Tickets',
        'Ashram Stay',
        'Vegetarian Meals',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 11,
      title: 'Sikkim Himalayan Paradise',
      duration: '5N/6D',
      locations: ['2N Gangtok', '2N Lachung', '1N Pelling'],
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe7CJuaKYK6zXUGdKbWbUP0nPib-7-wO0MUw&s',
      price: 22999,
      originalPrice: 28999,
      category: 'sikkim',
      inclusions: [
        'Flight Tickets',
        '3 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 12,
      title: 'North East Explorer - Sikkim',
      duration: '6N/7D',
      locations: ['3N Gangtok', '2N Lachung', '1N Pelling'],
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Ls9xds9boHOM8SqtB_Kc9I7vFSu7xR16PA&s',
      price: 25999,
      originalPrice: 32999,
      category: 'sikkim',
      inclusions: [
        'Flight Tickets',
        '4 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 3
    },
    {
      id: 13,
      title: 'Dubai Luxury Shopping Festival',
      duration: '4N/5D',
      locations: ['4N Dubai'],
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
      price: 54999,
      originalPrice: 69999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '5 Star Hotel',
        'Breakfast',
        '+3 more'
      ],
      moreOptions: 3
    },
    {
      id: 14,
      title: 'Singapore Family Fun',
      duration: '5N/6D',
      locations: ['5N Singapore'],
      image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80',
      price: 69999,
      originalPrice: 89999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '4 Star Hotel',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 15,
      title: 'Thailand Beach Paradise',
      duration: '5N/6D',
      locations: ['3N Phuket', '2N Bangkok'],
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=600&q=80',
      price: 45999,
      originalPrice: 59999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '4 Star Resort',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 16,
      title: 'Maldives Honeymoon Special',
      duration: '4N/5D',
      locations: ['4N Maldives'],
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80',
      price: 89999,
      originalPrice: 119999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '5 Star Water Villa',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 1
    },
    {
      id: 17,
      title: 'Bali Spiritual Retreat',
      duration: '6N/7D',
      locations: ['3N Ubud', '3N Seminyak'],
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
      price: 52999,
      originalPrice: 69999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '4 Star Villa',
        'Breakfast',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 18,
      title: 'Swiss Alps Adventure',
      duration: '7N/8D',
      locations: ['3N Zurich', '2N Interlaken', '2N Lucerne'],
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80',
      price: 129999,
      originalPrice: 159999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '4 Star Hotels',
        'Breakfast',
        '+3 more'
      ],
      moreOptions: 3
    },
    {
      id: 19,
      title: 'Europe Highlights Tour',
      duration: '9N/10D',
      locations: ['3N Paris', '3N Rome', '3N Barcelona'],
      image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80',
      price: 159999,
      originalPrice: 199999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '3 Star Hotels',
        'Breakfast',
        '+3 more'
      ],
      moreOptions: 4
    },
    {
      id: 20,
      title: 'USA West Coast Explorer',
      duration: '8N/9D',
      locations: ['3N Los Angeles', '3N Las Vegas', '2N San Francisco'],
      image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=600&q=80',
      price: 189999,
      originalPrice: 239999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '3 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 3
    },
    {
      id: 21,
      title: 'Australia Great Barrier Reef',
      duration: '5N/6D',
      locations: ['3N Cairns', '2N Sydney'],
      image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=600&q=80',
      price: 139999,
      originalPrice: 179999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '4 Star Hotels',
        'Breakfast',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 22,
      title: 'Japan Cherry Blossom Special',
      duration: '6N/7D',
      locations: ['3N Tokyo', '2N Kyoto', '1N Osaka'],
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
      price: 119999,
      originalPrice: 149999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '3 Star Hotels',
        'Breakfast',
        '+3 more'
      ],
      moreOptions: 2
    },
    {
      id: 23,
      title: 'Egypt Ancient Wonders',
      duration: '7N/8D',
      locations: ['3N Cairo', '2N Luxor', '2N Aswan'],
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLyZULLRKYNHSP0GvtRNLBDYSJd35EOoiEqQ&s',
      price: 99999,
      originalPrice: 129999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        '4 Star Hotels',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 3
    },
    {
      id: 24,
      title: 'Kenya Safari Adventure',
      duration: '6N/7D',
      locations: ['3N Masai Mara', '2N Amboseli', '1N Nairobi'],
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
      price: 149999,
      originalPrice: 189999,
      category: 'international',
      inclusions: [
        'Flight Tickets',
        'Safari Lodges',
        'All Meals',
        '+3 more'
      ],
      moreOptions: 2
    }
  ];

  // Updated filter logic combining category tabs and search bar
  const filteredPackages = packages.filter(pkg => {
    // 1. Check Category Tabs
    const matchCategory = selectedCategory === 'all' || pkg.category === selectedCategory;
    
    // 2. Check Search Bar ("Going To" option)
    let matchSearch = true;
    if (activeSearch && activeSearch.to) {
      const destination = activeSearch.to.toLowerCase();
      
      matchSearch = 
        pkg.category.toLowerCase().includes(destination) || 
        pkg.title.toLowerCase().includes(destination) ||
        pkg.locations.some(loc => loc.toLowerCase().includes(destination));
    }
  
    return matchCategory && matchSearch;
  });

  // Updated handleSearch to apply active search and reset category
  const handleSearch = () => {
    setActiveSearch(searchData);
    setSelectedCategory('all');
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const handlePackageSelect = (pkg) => {
    setSelectedPackage(pkg);
  };

  const closeDetails = () => {
    setSelectedPackage(null);
  };

  return (
    <div className="travel-packages-page">
      {/* Search Bar */}
      <div className="search-header">
        <div className="search-container">
          <div className="search-field">
            <label>STARTING FROM</label>
            <select 
              value={searchData.from}
              onChange={(e) => setSearchData(prev => ({...prev, from: e.target.value}))}
            >
              <option value="New Delhi">New Delhi</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Chennai">Chennai</option>
              <option value="Kolkata">Kolkata</option>
            </select>
          </div>
          
          <div className="search-field">
            <label>GOING TO</label>
            <select 
              value={searchData.to}
              onChange={(e) => setSearchData(prev => ({...prev, to: e.target.value}))}
            >
              <option value="">Select</option>
              <option value="Kerala">Kerala</option>
              <option value="Goa">Goa</option>
              <option value="Andaman">Andaman</option>
              <option value="Kashmir">Kashmir</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Himachal">Himachal Pradesh</option>
              <option value="Uttarakhand">Uttarakhand</option>
              <option value="Sikkim">Sikkim</option>
              <option value="Dubai">Dubai</option>
              <option value="Singapore">Singapore</option>
              <option value="Thailand">Thailand</option>
              <option value="Maldives">Maldives</option>
              <option value="Bali">Bali</option>
              <option value="Switzerland">Switzerland</option>
              <option value="Europe">Europe</option>
              <option value="USA">USA</option>
              <option value="Australia">Australia</option>
              <option value="Japan">Japan</option>
              <option value="Egypt">Egypt</option>
              <option value="Kenya">Kenya</option>
            </select>
          </div>
          
          <div className="search-field">
            <label>STARTING DATE</label>
            <input 
              type="date"
              value={searchData.startDate}
              onChange={(e) => setSearchData(prev => ({...prev, startDate: e.target.value}))}
            />
          </div>
          
          <button className="search-btn" onClick={handleSearch}>SEARCH</button>
        </div>
      </div>

      <div className="packages-container">
        {/* Left Sidebar - Filters */}
        <div className="filters-sidebar">
          <h3>FILTERS</h3>
          
          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('duration', !filters.duration)}>
              Duration (in Nights) <span className="arrow">▼</span>
            </div>
            {filters.duration && (
              <div className="filter-options">
                {[1,2,3,4,5,6,7,8,9,10].map(nights => (
                  <label key={nights}>
                    <input type="checkbox" /> {nights} Nights
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('flights', !filters.flights)}>
              Flights <span className="arrow">▼</span>
            </div>
            {filters.flights && (
              <div className="filter-options">
                <label><input type="checkbox" /> Direct Flights</label>
                <label><input type="checkbox" /> 1 Stop</label>
                <label><input type="checkbox" /> 2+ Stops</label>
              </div>
            )}
          </div>

          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('budget', !filters.budget)}>
              Budget (per person) <span className="arrow">▼</span>
            </div>
            {filters.budget && (
              <div className="filter-options">
                <label><input type="radio" name="budget" /> Under ₹10,000</label>
                <label><input type="radio" name="budget" /> ₹10,000 - ₹20,000</label>
                <label><input type="radio" name="budget" /> ₹20,000 - ₹30,000</label>
                <label><input type="radio" name="budget" /> Above ₹30,000</label>
              </div>
            )}
          </div>

          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('hotelCategory', !filters.hotelCategory)}>
              Hotel Category <span className="arrow">▼</span>
            </div>
            {filters.hotelCategory && (
              <div className="filter-options">
                <label><input type="checkbox" /> 2 Star</label>
                <label><input type="checkbox" /> 3 Star</label>
                <label><input type="checkbox" /> 4 Star</label>
                <label><input type="checkbox" /> 5 Star</label>
              </div>
            )}
          </div>

          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('cities', !filters.cities)}>
              Cities <span className="arrow">▼</span>
            </div>
            {filters.cities && (
              <div className="filter-options">
                <label><input type="checkbox" /> Kochi</label>
                <label><input type="checkbox" /> Munnar</label>
                <label><input type="checkbox" /> Alleppey</label>
                <label><input type="checkbox" /> Thekkady</label>
              </div>
            )}
          </div>

          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('buyNowPayLater', !filters.buyNowPayLater)}>
              Buy Now, Pay Later <span className="arrow">▼</span>
            </div>
            {filters.buyNowPayLater && (
              <div className="filter-options">
                <label><input type="checkbox" /> Available</label>
              </div>
            )}
          </div>

          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('themes', !filters.themes)}>
              Themes <span className="arrow">▼</span>
            </div>
            {filters.themes && (
              <div className="filter-options">
                <label><input type="checkbox" /> Romantic</label>
                <label><input type="checkbox" /> Adventure</label>
                <label><input type="checkbox" /> Family</label>
                <label><input type="checkbox" /> Beach</label>
              </div>
            )}
          </div>

          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('packageType', !filters.packageType)}>
              Package Type <span className="arrow">▼</span>
            </div>
            {filters.packageType && (
              <div className="filter-options">
                <label><input type="checkbox" /> Fixed Departure</label>
                <label><input type="checkbox" /> Customized</label>
              </div>
            )}
          </div>

          <div className="filter-section">
            <div className="filter-header" onClick={() => handleFilterChange('premium', !filters.premium)}>
              Premium Packages <span className="arrow">▼</span>
            </div>
            {filters.premium && (
              <div className="filter-options">
                <label><input type="checkbox" /> Premium Only</label>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Category Tabs */}
          <div className="category-tabs">
            {categories.map(category => (
              <button 
                key={category.id}
                className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name} ({category.count})
              </button>
            ))}
            <button className="show-packages-btn" onClick={() => {
              setSelectedCategory('all');
              setActiveSearch(null);
              setSearchData(prev => ({...prev, to: '', startDate: ''}));
            }}>SHOW PACKAGES</button>
          </div>

          {/* Sponsored Ad */}
          <div className="sponsored-ad">
            <div className="ad-content">
              <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Australia" />
              <div className="ad-text">
                <h3>Australia's best getaways</h3>
                <p>Explore the land down under with amazing deals</p>
                <button className="book-now-btn">Book Now</button>
              </div>
            </div>
          </div>

          {/* Package Cards */}
          <div className="packages-grid">
            {filteredPackages.length > 0 ? (
              filteredPackages.map(pkg => (
                <div key={pkg.id} className="package-card">
                  {pkg.moreOptions > 0 && (
                    <div className="more-options-badge">
                      {pkg.moreOptions} More Options Available
                    </div>
                  )}
                  
                  <div className="package-image">
                    <img 
                      src={pkg.image} 
                      alt={pkg.title}
                    />
                    <div className="image-overlay">
                      <div className="image-badge">
                        {pkg.category === 'international' ? '✈️' : '🇮🇳'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="package-content">
                    <div className="package-header">
                      <h3>{pkg.title}</h3>
                      {pkg.subtitle && <p className="package-subtitle">{pkg.subtitle}</p>}
                      <div className="package-duration">{pkg.duration}</div>
                    </div>
                    
                    <div className="package-locations">
                      {pkg.locations.map((location, index) => (
                        <span key={index}>{location}</span>
                      ))}
                    </div>
                    
                    <div className="package-price">
                      <span className="current-price">₹{pkg.price.toLocaleString('en-IN')}</span>
                      <span className="original-price">₹{pkg.originalPrice.toLocaleString('en-IN')}</span>
                    </div>
                    
                    <div className="package-inclusions">
                      <h4>Inclusions:</h4>
                      <ul>
                        {pkg.inclusions.slice(0, 3).map((inclusion, index) => (
                          <li key={index}>• {inclusion}</li>
                        ))}
                        {pkg.inclusions.length > 3 && <li>• +{pkg.inclusions.length - 3} more</li>}
                      </ul>
                    </div>
                    
                    <div className="package-actions">
                      <button className="view-details-btn" onClick={() => handlePackageSelect(pkg)}>
                        View Details
                      </button>
                      <Link to={`/contact?package=${pkg.id}`} className="book-package-btn">
                        Book Package
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results-message" style={{ padding: '2rem', textAlign: 'center', width: '100%' }}>
                <h3>No packages found matching your criteria.</h3>
                <p>Try selecting a different destination or checking the "ALL PACKAGES" tab.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Package Details Modal */}
      {selectedPackage && (
        <div className="package-details-overlay" onClick={closeDetails}>
          <div className="package-details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={closeDetails}>×</button>
            
            <div className="modal-header">
              <img src={selectedPackage.image} alt={selectedPackage.title} />
              <div className="modal-info">
                <h2>{selectedPackage.title}</h2>
                <p>{selectedPackage.duration}</p>
                <div className="modal-price">
                  <span className="current">₹{selectedPackage.price.toLocaleString('en-IN')}</span>
                  <span className="original">₹{selectedPackage.originalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="modal-content">
              <div className="modal-section">
                <h3>Locations</h3>
                <div className="locations-list">
                  {selectedPackage.locations.map((location, index) => (
                    <span key={index} className="location-tag">{location}</span>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>What's Included</h3>
                <ul className="inclusions-list">
                  {selectedPackage.inclusions.map((inclusion, index) => (
                    <li key={index}>✓ {inclusion}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-actions">
                <Link to={`/contact?package=${selectedPackage.id}`} className="book-now-modal-btn">
                  Book This Package
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelPackages;