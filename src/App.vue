<script setup>
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 class="text-xl font-semibold">Kasir Alfalah Bakery</h1>
      <nav class="flex gap-4">
        <RouterLink to="/pos" class="hover:underline">POS</RouterLink>
        <RouterLink to="/products" class="hover:underline">Produk</RouterLink>
      </nav>
    </header>

    <!-- Isi Halaman -->
    <main class="flex-1 p-4 bg-gray-50">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-200 text-center p-2 text-sm">
      © {{ new Date().getFullYear() }} Kasir Alfalah Bakery
    </footer>
  </div>
</template>

<style scoped>
/* styling ringan */
body {
  margin: 0;
  font-family: 'Inter', sans-serif;
}
</style>
