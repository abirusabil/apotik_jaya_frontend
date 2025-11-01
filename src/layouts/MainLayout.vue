<template>
  <div class="bg-gray-200 min-h-screen">
    <!-- Sidebar -->
    <Sidebar class="fixed left-0 top-0 h-screen w-64" />

    <!-- Konten utama -->
    <div class="ml-64 flex flex-col min-h-screen">
      <!-- Navbar -->
      <Navbar/>

      <!-- Main content -->
      <main class=" py-8 px-10 flex-1">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import Sidebar from '@/components/Sidebar.vue'
</script>
