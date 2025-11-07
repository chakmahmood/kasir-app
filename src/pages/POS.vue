<template>
  <div class="flex flex-col lg:flex-row gap-6">
    <!-- Kolom kiri: daftar produk -->
    <div class="flex-1">
      <ProductList :products="productsStore.products" @add="addToCart" />
    </div>

    <!-- Kolom kanan: keranjang -->
    <div class="flex-1 border rounded p-4 bg-white shadow-sm">
      <h2 class="text-lg font-semibold mb-2">Keranjang</h2>

      <div v-if="cart.items.length === 0" class="text-gray-500 text-sm">
        Belum ada item di keranjang.
      </div>

      <div v-else>
        <ul>
          <li
            v-for="item in cart.items"
            :key="item.id"
            class="flex justify-between items-center py-1 border-b last:border-none"
          >
            <div>
              <p>{{ item.name }}</p>
              <p class="text-xs text-gray-500">x{{ item.qty }}</p>
            </div>
            <div class="text-right">
              <p>Rp {{ formatPrice(item.price * item.qty) }}</p>
              <button
                @click="removeItem(item.id)"
                class="text-red-500 text-xs hover:underline"
              >
                Hapus
              </button>
            </div>
          </li>
        </ul>

        <hr class="my-3" />

        <div class="flex justify-between font-semibold text-lg">
          <span>Total:</span>
          <span>Rp {{ formatPrice(cart.totalPrice) }}</span>
        </div>

        <div class="mt-4 space-y-2">
          <input
            v-model.number="payment"
            type="number"
            placeholder="Jumlah bayar (Rp)"
            class="w-full border rounded p-2"
          />

          <button
            @click="checkout"
            class="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
            :disabled="cart.items.length === 0"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>

    <!-- Modal struk -->
    <div
      v-if="showReceipt"
      class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
    >
      <div class="bg-white p-6 rounded shadow-lg w-80">
        <h3 class="text-lg font-bold mb-2 text-center">Struk Pembayaran</h3>
        <p class="text-sm mb-1">Tanggal: {{ new Date().toLocaleString() }}</p>
        <hr class="my-2" />
        <ul>
          <li
            v-for="item in cartSnapshot.items"
            :key="item.id"
            class="flex justify-between text-sm"
          >
            <span>{{ item.name }} x{{ item.qty }}</span>
            <span>Rp {{ formatPrice(item.price * item.qty) }}</span>
          </li>
        </ul>
        <hr class="my-2" />
        <div class="flex justify-between text-sm font-semibold">
          <span>Total:</span>
          <span>Rp {{ formatPrice(cartSnapshot.total) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span>Bayar:</span>
          <span>Rp {{ formatPrice(cartSnapshot.payment) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span>Kembalian:</span>
          <span>Rp {{ formatPrice(cartSnapshot.change) }}</span>
        </div>

        <button
          class="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          @click="closeReceipt"
        >
          Tutup
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import ProductList from '../components/ProductList.vue'
import { useCartStore } from '../stores/cart'
import { useProductsStore } from '../stores/products'
import { ref, reactive } from 'vue'

// store
const cart = useCartStore()
const productsStore = useProductsStore()

// form checkout
const payment = ref(0)
const showReceipt = ref(false)
const cartSnapshot = reactive({
  items: [],
  total: 0,
  payment: 0,
  change: 0
})

function addToCart(product) {
  cart.addItem(product)
}

function removeItem(id) {
  cart.removeItem(id)
}

function checkout() {
  if (payment.value < cart.totalPrice) {
    alert('Uang kurang!')
    return
  }

  // simpan snapshot untuk struk
  cartSnapshot.items = JSON.parse(JSON.stringify(cart.items))
  cartSnapshot.total = cart.totalPrice
  cartSnapshot.payment = payment.value
  cartSnapshot.change = payment.value - cart.totalPrice

  // simpan transaksi ke localStorage
  const history = JSON.parse(localStorage.getItem('transactions') || '[]')
  history.push({
    date: new Date().toISOString(),
    ...cartSnapshot
  })
  localStorage.setItem('transactions', JSON.stringify(history))

  showReceipt.value = true
  payment.value = 0
  cart.clearCart()
}

function closeReceipt() {
  showReceipt.value = false
}

function formatPrice(value) {
  return new Intl.NumberFormat('id-ID').format(value)
}
</script>
