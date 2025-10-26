import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'

const Products = ({ filter = 'all' }) => {
  const dispatch = useDispatch()
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Sample products matching the elegant aesthetic
  const products = [
    {
      id: 1,
      name: "Minimalist Wool Coat",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop",
      category: "outerwear",
      isNew: true,
      onSale: false,
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 2,
      name: "Silk Evening Dress",
      price: 459.99,
      image: "https://images.unsplash.com/photo-1566479179816-d53e1cce8cdd?w=500&h=600&fit=crop",
      category: "dresses",
      isNew: true,
      onSale: false,
      sizes: ['XS', 'S', 'M', 'L']
    },
    {
      id: 3,
      name: "Cashmere Sweater",
      price: 189.99,
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=600&fit=crop",
      category: "knitwear",
      isNew: false,
      onSale: true,
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 4,
      name: "Linen Tailored Pants",
      price: 159.99,
      image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=500&h=600&fit=crop",
      category: "bottoms",
      isNew: false,
      onSale: false,
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 5,
      name: "Structured Leather Bag",
      price: 389.99,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=600&fit=crop",
      category: "accessories",
      isNew: true,
      onSale: false,
      sizes: ['One Size']
    },
    {
      id: 6,
      name: "Wool Wide-Leg Trousers",
      price: 229.99,
      image: "https://images.unsplash.com/photo-1506629905607-e48b0e67bc89?w=500&h=600&fit=crop",
      category: "bottoms",
      isNew: false,
      onSale: true,
      sizes: ['XS', 'S', 'M', 'L']
    }
  ]

  // Filter products based on props and selected category
  const filteredProducts = products.filter(product => {
    if (filter === 'new' && !product.isNew) return false
    if (filter === 'sale' && !product.onSale) return false
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false
    return true
  })

  const handleAddToCart = (product, e) => {
    e.preventDefault()
    e.stopPropagation()
    
    const productWithSize = {
      ...product,
      size: product.sizes[0]
    }
    
    dispatch(addToCart(productWithSize))
  }

  const categories = ['all', 'outerwear', 'dresses', 'knitwear', 'bottoms', 'accessories']

  return (
    <div className="px-8 py-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-light tracking-wide mb-4">
          {filter === 'new' ? 'New Arrivals' : 
           filter === 'sale' ? 'Sale' : 'Collection'}
        </h1>
        <p className="text-gray-600 font-light tracking-wide text-sm uppercase">
          {filteredProducts.length} items
        </p>
      </motion.div>

      {/* Category Filters - Minimal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center space-x-12 mb-16"
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`text-sm font-light tracking-[0.2em] uppercase transition-colors duration-300 ${
              selectedCategory === category
                ? 'text-black'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      {/* Products Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto"
      >
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group"
          >
            <Link 
              to={`/product/${product.id}`}
              className="block"
            >
              <div className="relative overflow-hidden bg-gray-50 mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {(product.isNew || product.onSale) && (
                  <div className="absolute top-4 left-4">
                    {product.isNew && (
                      <span className="bg-white text-black text-xs px-3 py-1 tracking-[0.1em] uppercase mr-2">New</span>
                    )}
                    {product.onSale && (
                      <span className="bg-black text-white text-xs px-3 py-1 tracking-[0.1em] uppercase">Sale</span>
                    )}
                  </div>
                )}
              </div>
              
              <div className="text-center">
                <h3 className="font-light tracking-wide text-lg mb-2">{product.name}</h3>
                <p className="text-gray-600 font-light tracking-wide mb-4">${product.price}</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => handleAddToCart(product, e)}
                  className="bg-black text-white px-8 py-3 text-sm tracking-[0.2em] uppercase font-light hover:bg-gray-800 transition-all duration-300 w-full"
                >
                  Add to Cart
                </motion.button>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <p className="text-gray-500 font-light tracking-wide uppercase">No products found</p>
        </motion.div>
      )}
    </div>
  )
}

export default Products