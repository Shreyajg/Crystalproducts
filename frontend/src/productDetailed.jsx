import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-teal-50 to-gray-50">
        <p className="text-gray-700 text-lg mb-4">Product not found.</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-gradient-to-r from-blue-800 to-teal-600 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-lg shadow-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-10 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-800 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 bg-clip-text text-transparent tracking-tight">
              Crystal Products
            </div>
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-800 to-teal-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm"
          >
            Back to Home
          </button>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6 flex flex-col items-center">
        {/* Product Image */}
        <div className="w-full max-w-md mb-8 bg-gradient-to-br from-blue-50 via-teal-50 to-gray-50 rounded-3xl p-6 shadow-2xl">
          <img src={product.image} alt={product.name} className="w-full h-auto object-contain rounded-xl" />
        </div>

        {/* Product Info */}
        <div className="text-center max-w-3xl">
          <div className="inline-block px-4 py-1.5 bg-gradient-to-r from-blue-100 to-teal-50 text-blue-800 rounded-full text-sm font-semibold mb-4">
            {product.category}
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 bg-clip-text text-transparent mb-6">
            {product.name}
          </h1>

          <p className="text-gray-700 text-lg mb-8 leading-relaxed">{product.desc}</p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <button onClick={() => {
    window.open(
      "https://wa.me/9741924787?text=Hi%2C%20I%20am%20interested%20in%20your%20products.%20Please%20contact%20me.",
      "_blank"
    );
  }} className="px-8 py-4 bg-gradient-to-r from-blue-800 to-teal-600 text-white rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
