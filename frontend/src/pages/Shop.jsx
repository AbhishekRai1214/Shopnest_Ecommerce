import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState(['All']);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
          setFilteredProducts(data);
          
          // Extract unique categories
          const cats = ['All', ...new Set(data.map((p) => p.category))];
          setCategories(cats);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim() !== '') {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [searchQuery, selectedCategory, products]);

  return (
    <div style={{ animation: 'fadeIn 0.8s ease-in-out' }}>
      <h2 style={{
        color: '#f97316',
        fontSize: '2.2rem',
        marginBottom: '30px',
        background: 'linear-gradient(to right, #f97316, #ea580c)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Explore Shop
      </h2>

      {/* Filters & Search Controls */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        marginBottom: '40px',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(24, 24, 27, 0.6)',
        padding: '20px',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.05)'
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            padding: '12px 20px',
            background: '#09090b',
            border: '1px solid #27272a',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '15px',
            outline: 'none',
            minWidth: '280px',
            flex: '1'
          }}
        />

        {/* Categories */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '10px 18px',
                background: selectedCategory === cat ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)' : '#18181b',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: selectedCategory === cat ? '0 4px 12px rgba(234, 88, 12, 0.2)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div style={{ color: '#a1a1aa', textAlign: 'center', fontSize: '1.2rem', padding: '40px 0' }}>Loading products...</div>
      ) : filteredProducts.length === 0 ? (
        <div style={{ color: '#a1a1aa', textAlign: 'center', fontSize: '1.2rem', padding: '40px 0' }}>No products found matching your criteria.</div>
      ) : (
        <div className="product-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '30px'
        }}>
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
