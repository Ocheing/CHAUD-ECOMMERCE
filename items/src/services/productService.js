// Mock service for demonstration
export const productService = {
  getProducts: () => Promise.resolve({ data: [] }),
  getProductById: (id) => Promise.resolve({ data: null }),
}