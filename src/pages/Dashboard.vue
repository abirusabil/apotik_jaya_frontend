<template>
  <MainLayout>
    <section>
      <h2 class="text-2xl font-bold text-gray-700 mb-4">Dashboard</h2>
      <div class="bg-white shadow rounded-xl p-4">
        <button
          @click="fetchData"
          class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Muat Data Pengguna
        </button>

        <ul v-if="users.length" class="mt-4 space-y-2">
          <li
            v-for="user in users"
            :key="user.id"
            class="border p-2 rounded bg-gray-50"
          >
            {{ user.name }}
          </li>
        </ul>
      </div>
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from '@/services/api'
import MainLayout from '@/layouts/MainLayout.vue'

interface User {
  id: number
  name: string
}

const users = ref<User[]>([])

const fetchData = async () => {
  const res = await api.get<User[]>('/users')
  users.value = res.data
}
</script>
