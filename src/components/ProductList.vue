<template>
  <div class="border rounded p-4 bg-white">
    <h2 class="text-lg font-semibold mb-2">Daftar Produk</h2>

    <div v-if="products.length === 0" class="text-gray-500 text-sm">
      Belum ada produk.
    </div>

    <ul>
      <li
        v-for="p in products"
        :key="p.id"
        class="flex justify-between items-center py-2 border-b last:border-none"
      >
        <div>
          <p class="font-medium">{{ p.name }}</p>
          <p class="text-sm text-gray-500">Rp {{ formatPrice(p.price) }}</p>
        </div>
        <button
          class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          @click="$emit('add', p)"
        >
          Tambah
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
// Props menerima daftar produk
defineProps({
  products: {
    type: Array,
    required: true
  }
})

// Fungsi helper untuk format harga
function formatPrice(value) {
  return new Intl.NumberFormat('id-ID').format(value)
}
</script>

<style scoped>
ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}
</style>
