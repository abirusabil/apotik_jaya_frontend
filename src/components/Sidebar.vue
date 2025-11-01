<template class="fixed">
  <aside class="w-64 bg-blue-500 text-white min-h-screen border-r">
    <nav class=" py-4 space-y-5">
      <h1 class="text-2xl uppercase text-center py-2 tracking-widest font-light">
        Apotik Jaya
      </h1>
      <RouterLink v-for="menu in menus" :key="menu.path" :to="menu.path"
        class="relative block pl-5 mr-8 px-3 py-3 rounded font-medium transition" :class="{
          'bg-blue-100 text-black': route.path === menu.path,
          'hover:bg-blue-100 hover:text-black text-white': route.path !== menu.path,
        }">
        <!-- garis indikator aktif di sisi kiri -->
        <span v-if="route.path === menu.path" class="absolute left-0 top-0 bottom-0 w-1 bg-black rounded-r"></span>

        {{ menu.name }}
      </RouterLink>
    </nav>
  </aside>
</template>
<script setup lang="ts">
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()

// daftar menu sidebar — tinggal tambah jika ada modul baru
const menus = [
  { name: 'Dashboard', path: '/' },
  { name: 'Obat', path:'/medicine'},
  { name: 'Suplier', path: '/suplier' },
  { name: 'Kategori', path:'/category'},
]
</script>
