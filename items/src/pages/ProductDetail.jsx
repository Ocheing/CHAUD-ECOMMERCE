import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'

const ProductDetail = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)

  // Mock product data
  const product = {
    id: 1,
    name: "Minimalist Wool Coat",
    price: 299.99,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=800&h=1000&fit=crop",
    ],
    category: "outerwear",
    description: "Crafted from the finest Australian merino wool, this minimalist coat offers unparalleled warmth and sophistication. Features a tailored fit, hidden placket, and hand-finished details that exemplify timeless elegance.",
    details: [
      "100% Merino Wool",
      "Hidden button placket",
      "Internal pocket",
      "Hand-finished seams",
      "Made in Italy"
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    onSale: false
  }

  const [selectedImage, setSelectedImage] = useState(0)

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size')
      return
    }
    
    const productWithSize = {
      ...product,
      size: selectedSize,
      quantity: quantity
    }
    
    dispatch(addToCart(productWithSize))
  }

  return (
    <div className="px-8 py-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-16"
      >
        
        {/* Product Images */}
        <div className="space-y-4">
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[3/4] bg-gray-50 overflow-hidden"
          >
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <div className="flex space-x-4">
            {product.images.map((image, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedImage(index)}
                className={`flex-1 aspect-square bg-gray-50 overflow-hidden ${
                  selectedImage === index ? 'ring-2 ring-black' : ''
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <nav className="text-sm text-gray-500 font-light tracking-wide">
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-black transition-colors">Shop</Link>
            <span className="mx-2">/</span>
            <span>{product.name}</span>
          </nav>

          <div>
            <h1 className="text-4xl font-light tracking-wide mb-4">{product.name}</h1>
            <p className="text-2xl font-light text-gray-600">${product.price}</p>
            {product.isNew && (
              <span className="inline-block bg-black text-white text-xs px-3 py-1 tracking-wide mt-2">NEW ARRIVAL</span>
            )}
          </div>

          <div>
            <p className="text-gray-600 font-light leading-relaxed tracking-wide">
              {product.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-light tracking-widest uppercase mb-4">Select Size</h3>
            <div className="flex space-x-3">
              {product.sizes.map((size) => (
                <motion.button
                  key={size}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 border text-sm font-light tracking-wide transition-all ${
                    selectedSize === size
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-black border-gray-300 hover:border-black'
                  }`}
                >
                  {size}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-light tracking-widest uppercase">Quantity</span>
              <div className="flex items-center border border-gray-300">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  -
                </button>
                <span className="w-10 h-10 flex items-center justify-center font-light">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`w-full py-4 text-sm tracking-widest font-light transition-all ${
                selectedSize
                  ? 'bg-black text-white hover:bg-gray-800'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              ADD TO CART
            </motion.button>
          </div>

          <div>
            <h3 className="text-sm font-light tracking-widest uppercase mb-4">Details</h3>
            <ul className="space-y-2">
              {product.details.map((detail, index) => (
                <li key={index} className="text-gray-600 font-light tracking-wide flex items-start">
                  <span className="mr-2">•</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ProductDetail