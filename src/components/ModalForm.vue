<template>
  <!-- Overlay -->
  <div v-if="isOpen" class="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
    <!-- Modal box -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
      <!-- Title -->
      <h2 class="text-xl font-semibold mb-4">
        {{ title }}
      </h2>

      <!-- Form -->
      <form @submit.prevent="onSubmit">
        <!-- Slot: tempat field form disisipkan dari komponen parent -->
        <slot></slot>

        <!-- Actions -->
        <div class="mt-6 flex justify-end space-x-2">
          <button type="button" @click="$emit('close')"
            class="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition">
            Batal
          </button>

          <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            Simpan
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
// Props yang diterima dari parent
defineProps<{
  isOpen: boolean
  title: string
}>()

// Event emitter
const emit = defineEmits(['save', 'close'])

// Fungsi submit form
function onSubmit() {
  emit('save')
}
</script>
