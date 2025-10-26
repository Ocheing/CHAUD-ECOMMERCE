import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen bg-white relative">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Navigation - Centered and Minimal */}
        <motion.nav 
          className="flex justify-between items-center px-12 py-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo - ATELIER */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl font-normal tracking-[0.4em] uppercase text-white"
          >
            ATELIER
          </motion.div>

          {/* Navigation Links - Centered */}
          <div className="flex space-x-16 absolute left-1/2 transform -translate-x-1/2">
            <Link 
              to="/products" 
              className="text-sm font-light tracking-[0.3em] uppercase text-white hover:text-gray-200 transition-colors duration-300"
            >
              Shop
            </Link>
            <Link 
              to="/new-arrivals" 
              className="text-sm font-light tracking-[0.3em] uppercase text-white hover:text-gray-200 transition-colors duration-300"
            >
              New Arrivals
            </Link>
            <Link 
              to="/sale" 
              className="text-sm font-light tracking-[0.3em] uppercase text-white hover:text-gray-200 transition-colors duration-300"
            >
              Sale
            </Link>
          </div>

          {/* Right side - Empty for perfect balance */}
          <div className="w-24 opacity-0">Balance</div>
        </motion.nav>

        {/* Horizontal Line - Centered */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="h-px bg-white bg-opacity-50 mx-12"
        />

        {/* Hero Section - Perfectly Centered */}
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="text-center w-full max-w-3xl">
            {/* Main Heading - Exact Spacing */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="mb-12"
            >
              <h1 className="text-7xl md:text-8xl font-light tracking-tight leading-[0.85] text-white">
                Timeless
              </h1>
              <h1 className="text-7xl md:text-8xl font-light tracking-tight leading-[0.85] text-white mt-2">
                Elegance
              </h1>
            </motion.div>

            {/* Subtitle - Perfect Spacing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mb-16"
            >
              <p className="text-lg font-light tracking-[0.2em] uppercase text-white text-opacity-90 leading-relaxed">
                Discover our curated collection of contemporary fashion
              </p>
            </motion.div>

            {/* Shop Collection Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
            >
              <Link to="/products">
                <motion.button
                  whileHover={{ 
                    scale: 1.02, 
                    backgroundColor: "#ffffff",
                    color: "#000000"
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-transparent text-white px-20 py-4 text-sm tracking-[0.3em] uppercase font-light border-2 border-white hover:bg-white hover:text-black transition-all duration-500"
                >
                  Shop Collection
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Minimal Footer - Bottom */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="px-12 py-8 border-t border-white border-opacity-20"
        >
          <div className="flex justify-between items-center text-sm text-white text-opacity-70">
            <div className="flex space-x-8">
              <span>© 2024 ATELIER</span>
              <span>All rights reserved</span>
            </div>
            <div className="flex space-x-6">
              <button className="hover:text-white hover:text-opacity-100 transition-colors tracking-[0.1em] uppercase">Instagram</button>
              <button className="hover:text-white hover:text-opacity-100 transition-colors tracking-[0.1em] uppercase">Contact</button>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  )
}

export default Home