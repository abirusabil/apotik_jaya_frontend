<template>
  <ModalForm
    :isOpen="isOpen"
    :title="isEdit ? 'Edit Kategori Obat' : 'Tambah Kategori Obat'"
    @close="$emit('close')"
    @save="saveHandler"
  >
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1">Kategori</label>
        <input
          v-model="form.name"
          type="text"
          placeholder="Masukkan Kategori"
          class="w-full border rounded px-3 py-2"
        />
      </div>
    </div>
  </ModalForm>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import ModalForm from '@/components/ModalForm.vue'

interface Category {
  id?: number
  name: string
}

const props = defineProps<{
  isOpen: boolean
  isEdit: boolean
  data?: Category | null
}>()

const emit = defineEmits(['save', 'close'])

const form = ref<Category>({
  name: ''
})

// Update form ketika modal dibuka dalam mode edit
watch(
  () => props.data,
  (val) => {
    if (val) {
      form.value = { ...val }
    } else {
      form.value = { name: ''}
    }
  },
  { immediate: true }
)

function saveHandler() {
  emit('save', form.value)
}
</script>
