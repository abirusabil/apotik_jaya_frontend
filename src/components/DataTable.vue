<template>
  <div class="bg-white shadow rounded-lg overflow-hidden p-7">
    <!-- 🔍 Search Bar -->
    <div class="flex justify-between items-center mb-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Cari data..."
        class="border px-3 py-2 rounded w-1/3 text-sm"
        @input="$emit('search', searchQuery)"
      />
      <slot name="actions"></slot>
    </div>

    <!-- 📋 Tabel Data -->
    <table class="w-full text-left border-collapse">
      <thead class="bg-gray-100 border-b">
        <tr>
          <th class="p-3 w-12">#</th>

          <th
            v-for="(col, i) in columns"
            :key="i"
            class="p-3 cursor-pointer select-none"
            @click="toggleSort(col.key)"
          >
            <div class="flex items-center gap-1">
              {{ col.label }}
              <span v-if="sortKey === col.key">
                <!-- Ascending -->
                <svg
                  v-if="sortOrder === 'asc'"
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 15l7-7 7 7"
                  />
                </svg>
                <!-- Descending -->
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </div>
          </th>

          <th class="p-3 w-60">Aksi</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in filteredAndSortedData" :key="item.id" class="border-b hover:bg-gray-50">
          <td class="p-3">{{ (meta.page - 1) * meta.limit + index + 1 }}</td>

          <td v-for="col in columns" :key="col.key" class="p-3">
            {{ col.key === 'price' ? formatCurrency(item[col.key]) : getValue(item, col.key) }}
          </td>

          <td class="p-3 flex space-x-2">
            <!-- ✅ Tombol Detail hanya muncul jika showDetailButton = true -->
            <button
              v-if="showDetailButton"
              @click="$emit('detail', item)"
              class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
            >
              Detail
            </button>

            <button
              @click="$emit('edit', item)"
              class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              @click="$emit('delete', item)"
              class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
            >
              Hapus
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 📑 Pagination -->
    <div class="flex justify-between items-center mt-4">
      <button
        @click="$emit('prev')"
        :disabled="meta.page === 1"
        class="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        Sebelumnya
      </button>

      <span>Halaman {{ meta.page }} dari {{ meta.totalPages }}</span>

      <button
        @click="$emit('next')"
        :disabled="meta.page === meta.totalPages"
        class="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        Selanjutnya
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Column {
  label: string
  key: string
}

/* Props */
const props = defineProps<{
  columns: Column[]
  data: any[]
  meta: { page: number; limit: number; totalPages: number }
  showDetailButton?: boolean // ✅ tombol detail opsional
}>()

/* Emits */
defineEmits(['edit', 'delete', 'detail', 'prev', 'next', 'search'])

/* State lokal */
const searchQuery = ref('')
const sortKey = ref('')
const sortOrder = ref<'asc' | 'desc'>('asc')

/* Helper functions */
function getValue(obj: any, path: string) {
  return path.split('.').reduce((acc, part) => acc?.[part], obj) ?? '-'
}

function toggleSort(key: string) {
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortOrder.value = 'asc'
  }
}

function formatCurrency(value: number | string) {
  const num = Number(value)
  if (isNaN(num)) return '-'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(num)
}

/* Computed: Sorting */
const filteredAndSortedData = computed(() => {
  let result = props.data

  if (sortKey.value) {
    result = [...result].sort((a, b) => {
      const valA = getValue(a, sortKey.value)
      const valB = getValue(b, sortKey.value)

      if (valA < valB) return sortOrder.value === 'asc' ? -1 : 1
      if (valA > valB) return sortOrder.value === 'asc' ? 1 : -1
      return 0
    })
  }

  return result
})
</script>
