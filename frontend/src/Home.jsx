import './Home.css'
import bgimage from './assets/products/poster.jpg';
import 'swiper/css';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { useEffect } from 'react';
import { useState} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


function Home() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

  // ...

  const handleProductClick = (product) => {
    // Navigate to the ProductDetailed page
    // You can pass product id, slug, or the entire product object as state
    navigate(`/products/${product._id}`, { state: { product } });
  };
  const handleCategoryClick = (categoryName) => {
    navigate(`/category/${categoryName}`);
};

    useEffect(() => {
        // Fetch products from backend
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/v1/home/');
                setProducts(response.data.data); 
                console.log(response.data.data.map(p => p.image)); 
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };

        fetchProducts();
    }, []);

    useEffect(() => {
        // Smooth scroll behavior
        document.documentElement.style.scrollBehavior = 'smooth';
        
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in-up');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-animate').forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* Sleek Modern Navbar */}
            <nav className='fixed top-0 z-50 w-full bg-gray-50/98 backdrop-blur-lg shadow-sm border-b border-gray-200/50'>
                <div className='max-w-7xl mx-auto px-10 py-5 flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 bg-gradient-to-br from-blue-800 to-teal-500 rounded-lg flex items-center justify-center'>
                            <span className='text-white font-bold text-xl'>C</span>
                        </div>
                        <div className='text-2xl font-bold bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 bg-clip-text text-transparent tracking-tight'>
                            Crystal Products
                        </div>
                    </div>
                    <ul className='flex items-center gap-12'>
                        <li>
                            <button onClick={() => {
                window.open(
                "https://wa.me/9741924787?text=Hi%2C%20I%20am%20interested%20in%20your%20products.%20Please%20contact%20me.",
                "_blank"
                );
            }}className='px-6 py-2.5 bg-gradient-to-r from-blue-800 to-teal-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm'>
                                Contact Us!
                            </button>
                        </li>
                    </ul>
                </div>
            </nav>

            {/* Hero Section with Smooth Gradient Overlay */}
            <div 
                className='relative flex flex-col justify-center items-center h-[650px] w-full mt-[72px] overflow-hidden'
                style={{ backgroundImage: `url(${bgimage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                {/* Smooth Gradient Overlay */}
                <div className='absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-teal-700/60'></div>
                
                <div className='relative z-10 text-center px-6 animate-fade-in'>
                    <h1 className='text-7xl font-extrabold text-white mb-6 drop-shadow-2xl tracking-tight leading-tight'>
                        Crystal Products
                    </h1>
                    <p className='text-3xl text-white/95 mb-10 font-light max-w-3xl mx-auto leading-relaxed'>
                        Connecting Innovation, One Joint at a Time.
                    </p>
                    <div className='flex gap-4 justify-center'>
                        <a href='#products' className='px-10 py-4 bg-white text-blue-800 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105 text-base'>
                            Explore Products
                        </a>
                        <a href='#about' className='px-10 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm text-base'>
                            Get Started
                        </a>
                    </div>
                </div>
            </div>

            {/* About Us Section */}
            <div id='about' className='scroll-animate bg-gray-50 py-24 opacity-0'>
                <div className='max-w-6xl mx-auto px-10'>
                    <div className='text-center mb-14'>
                        <span className='inline-block px-4 py-1.5 bg-gradient-to-r from-blue-100 to-teal-50 text-blue-800 rounded-full text-sm font-semibold mb-4'>
                            WHO WE ARE
                        </span>
                        <h2 className='text-5xl font-bold bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 bg-clip-text text-transparent mb-6 leading-tight'>
                            About Crystal Products
                        </h2>
                        <div className='w-24 h-1.5 bg-gradient-to-r from-blue-800 to-teal-500 mx-auto rounded-full'></div>
                    </div>
                    <p className='text-gray-700 text-xl leading-relaxed text-center max-w-5xl mx-auto font-light'>
                        Crystal Products is a trusted supplier of high-quality soldering and electronic materials. We specialize in providing comprehensive solutions for the electronics manufacturing industry, including solder wires, bars, pastes, fluxes, adhesives, and cleaning solutions. With decades of expertise, we serve industries such as automotive, consumer electronics, aerospace, telecommunications, and defense. Our commitment to quality, innovation, and customer satisfaction makes us the preferred partner for businesses seeking reliable electronic assembly materials.
                    </p>
                </div>
            </div>

            {/* Our Products Section */}
            <div id='products' className='scroll-animate bg-white py-24 opacity-0'>
                <div className='max-w-7xl mx-auto px-10'>
                    <div className='text-center mb-20'>
                        <span className='inline-block px-4 py-1.5 bg-gradient-to-r from-blue-100 to-teal-50 text-blue-800 rounded-full text-sm font-semibold mb-4'>
                            OUR CATALOG
                        </span>
                        <h2 className='text-5xl font-bold bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 bg-clip-text text-transparent mb-6 leading-tight'>
                            Featured Products
                        </h2>
                        <div className='w-24 h-1.5 bg-gradient-to-r from-blue-800 to-teal-500 mx-auto rounded-full mb-4'></div>
                        <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
                            Explore our premium collection of soldering and electronic assembly materials
                        </p>
                    </div>

                    <Swiper 
                        className='py-16 px-6'
                        modules={[Navigation, Autoplay]}
                        spaceBetween={35}
                        slidesPerView={4}
                        navigation
                        autoplay={{ delay: 3500, disableOnInteraction: false }}
                        loop={true}
                        breakpoints={{
                            320: { slidesPerView: 1, spaceBetween: 20 },
                            640: { slidesPerView: 2, spaceBetween: 25 },
                            1024: { slidesPerView: 3, spaceBetween: 30 },
                            1280: { slidesPerView: 4, spaceBetween: 35 }
                        }}
                    >
                            {products.map((product, ind) => (
                            <SwiperSlide key={ind} className='flex justify-center items-center'>
                                <div 
                                className='group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 cursor-pointer'
                                onClick={() => handleProductClick(product)}
                                >
                                <div className='w-56 h-56 mx-auto flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 via-teal-50 to-gray-50'>
                                    <img 
                                    src={product.image}
                                    alt={product.name || `Product ${ind + 1}`}
                                    className='w-48 h-48 object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-md'
                                    />
                                </div>
                                <h1 className="text-center">{product.name}</h1>
                                </div>
                            </SwiperSlide>
                            ))}

                    </Swiper>
                </div>
            </div>

            {/* Why Work With Us Section */}
            <div className='scroll-animate bg-gradient-to-b from-gray-50 to-white py-24 opacity-0'>
                <div className='max-w-7xl mx-auto px-10'>
                    <div className='text-center mb-20'>
                        <span className='inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-teal-50 text-blue-800 rounded-full text-sm font-semibold mb-4'>
                            WHY CHOOSE US
                        </span>
                        <h2 className='text-5xl font-bold bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 bg-clip-text text-transparent mb-10 leading-tight'>
                            Why Work With Crystal Products?
                        </h2>
                        <div className='w-24 mt-2 h-1.5 bg-gradient-to-r from-blue-800 to-teal-500 mx-auto rounded-full mb-4'></div>
                        <p className='text-gray-600 text-lg max-w-3xl mx-auto'>
                            Your trusted partner for comprehensive soldering and electronic assembly solutions
                        </p>
                    </div>
                    
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                        <div className='group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100'>
                            <div className='w-16 h-16 bg-gradient-to-br from-blue-800 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg'>
                                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' />
                                </svg>
                            </div>
                            <h3 className='text-xl font-bold text-gray-800 mb-3'>Comprehensive Product Range</h3>
                            <p className='text-gray-600 leading-relaxed text-base'>Complete selection of solder wires, bars, pastes, fluxes, adhesives, and cleaning solutions for all your electronic assembly needs</p>
                        </div>

                        <div className='group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100'>
                            <div className='w-16 h-16 bg-gradient-to-br from-blue-800 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg'>
                                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                                </svg>
                            </div>
                            <h3 className='text-xl font-bold text-gray-800 mb-3'>International Standards</h3>
                            <p className='text-gray-600 leading-relaxed text-base'>High-quality materials meeting international standards including IPC, RoHS, and REACH compliance for reliable performance</p>
                        </div>

                        <div className='group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100'>
                            <div className='w-16 h-16 bg-gradient-to-br from-blue-800 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg'>
                                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4' />
                                </svg>
                            </div>
                            <h3 className='text-xl font-bold text-gray-800 mb-3'>Customizable Solutions</h3>
                            <p className='text-gray-600 leading-relaxed text-base'>Tailored products and OEM support to meet your specific requirements and manufacturing processes</p>
                        </div>

                        <div className='group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100'>
                            <div className='w-16 h-16 bg-gradient-to-br from-blue-800 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg'>
                                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' />
                                </svg>
                            </div>
                            <h3 className='text-xl font-bold text-gray-800 mb-3'>Expert Technical Support</h3>
                            <p className='text-gray-600 leading-relaxed text-base'>Knowledgeable team ready to help you choose the right products and provide technical guidance for optimal results</p>
                        </div>

                        <div className='group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100'>
                            <div className='w-16 h-16 bg-gradient-to-br from-blue-800 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg'>
                                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' />
                                </svg>
                            </div>
                            <h3 className='text-xl font-bold text-gray-800 mb-3'>Reliable Delivery & Packaging</h3>
                            <p className='text-gray-600 leading-relaxed text-base'>Secure packaging and timely delivery to ensure your materials arrive safely and on schedule</p>
                        </div>

                        <div className='group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100'>
                            <div className='w-16 h-16 bg-gradient-to-br from-blue-800 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg'>
                                <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 10V3L4 14h7v7l9-11h-7z' />
                                </svg>
                            </div>
                            <h3 className='text-xl font-bold text-gray-800 mb-3'>Innovation & Safety</h3>
                            <p className='text-gray-600 leading-relaxed text-base'>Advanced formulations including no-clean, water-soluble, halide-free, and low-alpha solder options for modern applications</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Explore Categories Section */}
            <div className='scroll-animate bg-white py-24 opacity-0'>
                <div className='max-w-7xl mx-auto px-10'>
                    <div className='text-center mb-20'>
                        <span className='inline-block px-4 py-1.5 bg-gradient-to-r from-blue-100 to-teal-50 text-blue-800 rounded-full text-sm font-semibold mb-4'>
                            BROWSE BY CATEGORY
                        </span>
                        <h2 className='text-5xl font-bold bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 bg-clip-text text-transparent mb-6 leading-tight'>
                            Explore Product Categories
                        </h2>
                        <div className='w-24 h-1.5 bg-gradient-to-r from-blue-800 to-teal-500 mx-auto rounded-full'></div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                        {[
                            { name: 'Solder Materials', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                            { name: 'Solder Paste\n(Lead-free & Leaded)', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' },
                            { name: 'Flux & Flux Paste', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
                            { name: 'Adhesives', icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' },
                            { name: 'Solder Wick /\nDesoldering Tools', icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4' },
                            { name: 'Iron Tip Tinner /\nCleaner', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' },
                            { name: 'Water-Based Cleaners', icon: 'M19 14l-7 7m0 0l-7-7m7 7V3' },
                            { name: 'Solder Preforms &\n3D Package Balls', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' }
                        ].map((category, idx) => (
                            <div
                                key={idx}
                                className='group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden border border-gray-100 hover:-translate-y-2'
                                onClick={() => handleCategoryClick(category.name)}
                            >
                                <div className='absolute inset-0 bg-gradient-to-br from-blue-800 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                                <div className='relative z-10 flex flex-col items-center'>
                                    <div className='w-14 h-14 bg-gradient-to-br from-blue-100 to-teal-50 group-hover:bg-white/20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110'>
                                        <svg className='w-7 h-7 text-blue-800 group-hover:text-white transition-colors duration-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d={category.icon} />
                                        </svg>
                                    </div>
                                    <h3 className='text-base font-bold text-gray-800 group-hover:text-white transition-colors duration-500 text-center leading-snug whitespace-pre-line'>
                                        {category.name}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Modern Footer */}
            <footer className='bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-gray-300 px-10 py-16 mt-10'>
                <div className='max-w-7xl mx-auto'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12'>
                        <div>
                            <div className='flex items-center gap-3 mb-6'>
                                <div className='w-10 h-10 bg-gradient-to-br from-blue-800 to-teal-500 rounded-lg flex items-center justify-center'>
                                    <span className='text-white font-bold text-xl'>C</span>
                                </div>
                                <h3 className='text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent'>
                                    Crystal Products
                                </h3>
                            </div>
                            <p className='text-sm text-gray-400 leading-relaxed mb-6'>
                                Your trusted supplier of high-quality soldering and electronic materials. Connecting innovation, one joint at a time.
                            </p>
                            <div className='flex gap-3'>
                                <a href='#' className='w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-blue-800 hover:to-teal-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110'>
                                    <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                                        <path d='M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z'/>
                                    </svg>
                                </a>
                                <a href='#' className='w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-blue-800 hover:to-teal-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110'>
                                    <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                                        <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'/>
                                    </svg>
                                </a>
                                <a href='#' className='w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-blue-800 hover:to-teal-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110'>
                                    <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                                        <path d='M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z'/>
                                    </svg>
                                </a>
                            </div>
                        </div>
                        
                        <div>
                            <h4 className='font-bold mb-6 text-white text-lg'>Products</h4>
                            <ul className='space-y-3 text-sm'>
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300' onClick={()=>handleCategoryClick("Solder Wires")}>Solder Wires & Bars</li>
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300' onClick={()=>handleCategoryClick("Solder Pastes")}>Solder Pastes</li>
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300' onClick={()=>handleCategoryClick("FLuxes & Cleaners")}>Fluxes & Cleaners</li>
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300' onClick={()=>handleCategoryClick("Adhesives & Coatings")}>Adhesives & Coatings</li>
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300'>
                                    <a href='#products' >View All Products</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className='font-bold mb-6 text-white text-lg'>Quick Links</h4>
                            <ul className='space-y-3 text-sm'>
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300' onClick={()=> navigate('/home/')}>Home</li>
                                
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300'>
                                    <a href='#about'>About Us</a>
                                </li>
                                
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300'>
                                    <a href='#products'>Our Products</a>
                                </li>
                                
                                <li className='hover:text-teal-400 transition-colors cursor-pointer hover:translate-x-1 duration-300' 
                                    onClick={() => window.open(
                                        "https://wa.me/9741924787?text=Hi%2C%20I%20am%20interested%20in%20your%20products.%20Please%20contact%20me.",
                                        "_blank"
                                    )}>
                                    Contact
                                </li>
                                </ul>

                        </div>

                        <div>
                            <h4 className='font-bold mb-6 text-white text-lg'>Contact Info</h4>
                            <div className='flex flex-col space-y-4 text-sm'>
                                <a href='mailto:info@crystalproducts.com' className='hover:text-teal-400 transition-colors flex items-start gap-3 group'>
                                    <svg className='w-5 h-5 text-teal-500 mt-0.5 group-hover:scale-110 transition-transform' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' />
                                    </svg>
                                    <span>info@crystalproducts.com</span>
                                </a>
                                <a href='tel:+15551234567' className='hover:text-teal-400 transition-colors flex items-start gap-3 group'>
                                    <svg className='w-5 h-5 text-teal-500 mt-0.5 group-hover:scale-110 transition-transform' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' />
                                    </svg>
                                    <span>+1 (555) 123-4567</span>
                                </a>
                                <div className='flex items-start gap-3'>
                                    <svg className='w-5 h-5 text-teal-500 mt-0.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 11a3 3 0 11-6 0 3 3 0 016 0z' />
                                    </svg>
                                    <span className='text-gray-400'>123 Industrial Blvd<br/>Suite 500, Tech City, TC 12345</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='pt-8 border-t border-gray-800'>
                        <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500'>
                            <p>© {new Date().getFullYear()} Crystal Products. All rights reserved.</p>
                            <div className='flex gap-6'>
                                <a href='#' className='hover:text-teal-400 transition-colors'>Privacy Policy</a>
                                <a href='#' className='hover:text-teal-400 transition-colors'>Terms of Service</a>
                                <a href='#' className='hover:text-teal-400 transition-colors'>Sitemap</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Home;
