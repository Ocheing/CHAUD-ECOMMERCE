import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'

const LayoutWithHeader = ({ children }) => {
  const { itemCount } = useSelector((state) => state.cart)

  return (
    <div className="min-h-screen bg-white">
      {/* Minimal Header matching home page design */}
      <motion.nav 
        className="flex justify-between items-center px-12 py-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo */}
        <Link to="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl font-normal tracking-[0.4em] uppercase"
          >
            ATELIER
          </motion.div>
        </Link>

        {/* Navigation Links - Centered */}
        <div className="flex space-x-16 absolute left-1/2 transform -translate-x-1/2">
          <Link 
            to="/products" 
            className="text-sm font-light tracking-[0.3em] uppercase hover:text-gray-600 transition-colors duration-300"
          >
            Shop
          </Link>
          <Link 
            to="/new-arrivals" 
            className="text-sm font-light tracking-[0.3em] uppercase hover:text-gray-600 transition-colors duration-300"
          >
            New Arrivals
          </Link>
          <Link 
            to="/sale" 
            className="text-sm font-light tracking-[0.3em] uppercase hover:text-gray-600 transition-colors duration-300"
          >
            Sale
          </Link>
        </div>

        {/* Cart */}
        <div className="flex items-center">
          <Link 
            to="/cart" 
            className="text-sm font-light tracking-[0.3em] uppercase hover:text-gray-600 transition-colors duration-300 relative"
          >
            Cart
            {itemCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-3 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
              >
                {itemCount}
              </motion.span>
            )}
          </Link>
        </div>
      </motion.nav>

      {/* Horizontal Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8 }}
        className="h-px bg-gray-300 mx-12 mb-8"
      />

      {/* Page Content */}
      <main>
        {children}
      </main>

      {/* Minimal Footer */}
      <footer className="px-12 py-8 border-t border-gray-200 mt-20">
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div className="flex space-x-8">
            <span>© 2024 ATELIER</span>
            <span>All rights reserved</span>
          </div>
          <div className="flex space-x-6">
            <button className="hover:text-black transition-colors tracking-[0.1em] uppercase">Instagram</button>
            <button className="hover:text-black transition-colors tracking-[0.1em] uppercase">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LayoutWithHeader