<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50"
  >
    <div class="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
      <!-- Tombol close -->
      <button
        @click="$emit('close')"
        class="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
      >
        ✕
      </button>

      <h2 class="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
        Detail Obat
      </h2>

      <!-- Isi detail -->
      <div class="space-y-3">
        <div>
          <label class="text-sm text-gray-600">Nama Obat:</label>
          <p class="font-medium text-gray-900">{{ data?.name || '-' }}</p>
        </div>

        <div>
          <label class="text-sm text-gray-600">Deskripsi:</label>
          <p class="text-gray-900">{{ data?.description || '-' }}</p>
        </div>

        <div>
          <label class="text-sm text-gray-600">Harga:</label>
          <p class="text-gray-900">{{ formatPrice(data?.price) }}</p>
        </div>

        <div>
          <label class="text-sm text-gray-600">Suplier:</label>
          <p class="text-gray-900">{{ data?.suplier?.name || '-' }}</p>
        </div>

        <div>
          <label class="text-sm text-gray-600">Kategori:</label>
          <p class="text-gray-900">{{ data?.category?.name || '-' }}</p>
        </div>
      </div>

      <!-- Tombol Tutup -->
      <div class="mt-6 flex justify-end">
        <button
          @click="$emit('close')"
          class="px-4 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded"
        >
          Tutup
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Medicine {
  id?: number
  name: string
  description: string
  price: number
  suplier?: { id: number; name: string }
  category?: { id: number; name: string }
}

const props = defineProps<{
  isOpen: boolean
  data?: Medicine | null
}>()

defineEmits(['close'])

function formatPrice(value?: number) {
  if (!value && value !== 0) return '-'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
  }).format(value)
}
</script>
