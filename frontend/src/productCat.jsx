import { useEffect, useState } from 'react';
import { useLocation, useNavigate,useParams } from 'react-router-dom';
import axios from 'axios';

function CategoryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    const { categoryName } = useParams();
    const category = categoryName;
    const handleProductClick=(product)=>{
        navigate(`/products/${product._id}`, { state: { product } });
    }
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Fetch products from backend
  useEffect(() => {
    if (!category) {
      setError('Category not specified');
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:8000/api/v1/home/?category=${encodeURIComponent(category)}`);
        setProducts(response.data.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching category products:', err);
        setError('Failed to load products');
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-800 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-gray-700 text-lg mb-4">{error}</p>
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
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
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

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-blue-800 via-blue-700 to-teal-600 bg-clip-text text-transparent">
            {category} Products
          </h1>

          {products.length === 0 ? (
            <p className="text-center text-gray-600 text-lg">No products found in this category.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/products/${product._id}`, { state: { product } })}
                  className="cursor-pointer bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300"
                >
                  <div className="w-full h-48 mb-4 flex items-center justify-center bg-gradient-to-br from-blue-50 via-teal-50 to-gray-50 rounded-xl p-4">
                    <img src={product.image} alt={product.name} className="object-contain h-full" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h2>
                  <p className="text-gray-600 text-sm">{product.desc?.slice(0, 80)}...</p>
                  <div className="mt-4 inline-block px-3 py-1 bg-gradient-to-r from-blue-100 to-teal-50 text-blue-800 rounded-full text-xs font-semibold">
                    {product.category}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CategoryPage;
