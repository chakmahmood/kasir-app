import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [
      { id: 1, name: 'Kopi Hitam', price: 10000 },
      { id: 2, name: 'Teh Manis', price: 8000 },
      { id: 3, name: 'Roti Bakar', price: 15000 }
    ]
  }),
  actions: {
    addProduct(product) {
      const newId = Date.now()
      this.products.push({ id: newId, ...product })
    },
    updateProduct(id, updated) {
      const index = this.products.findIndex(p => p.id === id)
      if (index !== -1) this.products[index] = { ...this.products[index], ...updated }
    },
    deleteProduct(id) {
      this.products = this.products.filter(p => p.id !== id)
    }
  }
})
