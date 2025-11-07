<template>
  <div class="max-w-3xl mx-auto bg-white rounded p-6 shadow-sm">
    <h1 class="text-xl font-semibold mb-4 text-center sm:text-left">
      Manajemen Produk
    </h1>

    <!-- Form tambah / edit produk -->
    <form
      @submit.prevent="saveProduct"
      class="flex flex-col sm:flex-row gap-2 mb-4"
    >
      <input
        v-model="form.name"
        type="text"
        placeholder="Nama produk"
        class="border p-2 rounded flex-1 w-full"
        required
      />

      <input
        v-model.number="form.price"
        type="number"
        placeholder="Harga (Rp)"
        class="border p-2 rounded w-full sm:w-40"
        required
      />

      <div class="flex gap-2">
        <button
          type="submit"
          class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full sm:w-auto"
        >
          {{ editId ? 'Update' : 'Tambah' }}
        </button>

        <button
          v-if="editId"
          @click="cancelEdit"
          type="button"
          class="bg-gray-400 text-white px-3 py-2 rounded hover:bg-gray-500 w-full sm:w-auto"
        >
          Batal
        </button>
      </div>
    </form>

    <!-- Daftar produk -->
    <div class="overflow-x-auto">
      <table class="w-full min-w-[400px] border text-sm">
        <thead class="bg-gray-100">
          <tr>
            <th class="p-2 text-left border-b">Nama</th>
            <th class="p-2 text-left border-b">Harga</th>
            <th class="p-2 text-center border-b w-32">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="p in productsStore.products"
            :key="p.id"
            class="border-b hover:bg-gray-50"
          >
            <td class="p-2">{{ p.name }}</td>
            <td class="p-2 whitespace-nowrap">
              Rp {{ formatPrice(p.price) }}
            </td>
            <td class="p-2 text-center whitespace-nowrap">
              <button
                @click="editProduct(p)"
                class="text-blue-600 hover:underline mx-1"
              >
                Edit
              </button>
              <button
                @click="deleteProduct(p.id)"
                class="text-red-600 hover:underline mx-1"
              >
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      v-if="!productsStore.products.length"
      class="text-gray-500 text-sm text-center mt-4"
    >
      Belum ada produk.
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useProductsStore } from '../stores/products'

const productsStore = useProductsStore()

// State form
const form = reactive({
  name: '',
  price: ''
})
const editId = ref(null)

function saveProduct() {
  if (!form.name || !form.price) return

  if (editId.value) {
    productsStore.updateProduct(editId.value, { ...form })
  } else {
    productsStore.addProduct({ ...form })
  }

  resetForm()
}

function editProduct(product) {
  editId.value = product.id
  form.name = product.name
  form.price = product.price
}

function deleteProduct(id) {
  if (confirm('Yakin hapus produk ini?')) {
    productsStore.deleteProduct(id)
  }
}

function cancelEdit() {
  resetForm()
}

function resetForm() {
  form.name = ''
  form.price = ''
  editId.value = null
}

function formatPrice(value) {
  return new Intl.NumberFormat('id-ID').format(value)
}
</script>
