import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity, clearCart } from '../store/slices/cartSlice'

const Cart = () => {
  const { items, total, itemCount } = useSelector((state) => state.cart)
  const dispatch = useDispatch()

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(id))
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }))
    }
  }

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id))
  }

  if (items.length === 0) {
    return (
      <div className="px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <h1 className="text-4xl font-light tracking-wide mb-8">Your Cart</h1>
          <p className="text-gray-600 font-light tracking-wide mb-8">Your cart is empty</p>
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-black text-white px-12 py-4 text-sm tracking-widest font-light hover:bg-gray-800 transition-all duration-300"
            >
              CONTINUE SHOPPING
            </motion.button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="px-8 py-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-light tracking-wide mb-12 text-center">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            {items.map((item, index) => (
              <motion.div
                key={`${item.id}-${item.size}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex border-b border-gray-200 pb-8"
              >
                {/* Product Image */}
                <div className="w-24 h-32 bg-gray-50 overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 ml-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-light tracking-wide mb-2">{item.name}</h3>
                      <p className="text-gray-600 font-light text-sm mb-2">Size: {item.size}</p>
                      <p className="text-lg font-light">${item.price}</p>
                    </div>
                    
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-gray-400 hover:text-black transition-colors text-sm font-light"
                    >
                      Remove
                    </button>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-4 mt-4">
                    <span className="text-sm font-light tracking-wide">Quantity:</span>
                    <div className="flex items-center border border-gray-300">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 h-8 flex items-center justify-center font-light text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-50 p-8 h-fit"
          >
            <h2 className="text-2xl font-light tracking-wide mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm font-light tracking-wide">
                <span>Subtotal ({itemCount} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-light tracking-wide">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-sm font-light tracking-wide">
                <span>Tax</span>
                <span>${(total * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-300 pt-4 flex justify-between text-lg font-light">
                <span>Total</span>
                <span>${(total * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <Link to="/checkout">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-black text-white py-4 text-sm tracking-widest font-light hover:bg-gray-800 transition-all duration-300 mb-4"
              >
                PROCEED TO CHECKOUT
              </motion.button>
            </Link>

            <button
              onClick={() => dispatch(clearCart())}
              className="w-full border border-black text-black py-4 text-sm tracking-widest font-light hover:bg-black hover:text-white transition-all duration-300"
            >
              CLEAR CART
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default Cart