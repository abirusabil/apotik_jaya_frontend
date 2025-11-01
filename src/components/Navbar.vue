<template>
  <header class="bg-white shadow py-5 flex pr-5">
    <div class="ml-auto text-gray-500 py-2 text-sm mr-5">
      {{ pageTitle }}
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

// Ambil route aktif
const route = useRoute()

// Tentukan nama halaman berdasarkan path
const pageTitle = computed(() => {
  switch (route.path) {
    case '/':
      return 'Dashboard'
    case '/suplier':
    case '/supliers':
      return 'Suplier'
    case '/produk':
      return 'Produk'
    default:
      // Hilangkan slash pertama dan kapital huruf pertama
      return route.path.replace('/', '').charAt(0).toUpperCase() + route.path.slice(2)
  }
})
</script>

