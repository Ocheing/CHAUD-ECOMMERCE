import { motion } from 'framer-motion'

const Checkout = () => {
  return (
    <div className="px-8 py-12">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-3xl font-light tracking-wide text-center mb-8"
      >
        Checkout
      </motion.h1>
      <p className="text-gray-600 text-center font-light tracking-wide">
        Checkout functionality will be implemented here
      </p>
    </div>
  )
}

export default Checkout