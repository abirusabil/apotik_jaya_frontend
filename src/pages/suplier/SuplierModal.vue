<template>
  <ModalForm
    :isOpen="isOpen"
    :title="isEdit ? 'Edit Suplier' : 'Tambah Suplier'"
    @close="$emit('close')"
    @save="saveHandler"
  >
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1">Nama Suplier</label>
        <input
          v-model="form.name"
          type="text"
          placeholder="Masukkan nama suplier"
          class="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">Email</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="Masukkan email suplier"
          class="w-full border rounded px-3 py-2"
        />
      </div>
    </div>
  </ModalForm>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import ModalForm from '@/components/ModalForm.vue'

interface Suplier {
  id?: number
  name: string
  email: string
}

const props = defineProps<{
  isOpen: boolean
  isEdit: boolean
  data?: Suplier | null
}>()

const emit = defineEmits(['save', 'close'])

const form = ref<Suplier>({
  name: '',
  email: ''
})

// Update form ketika modal dibuka dalam mode edit
watch(
  () => props.data,
  (val) => {
    if (val) {
      form.value = { ...val }
    } else {
      form.value = { name: '', email: ''}
    }
  },
  { immediate: true }
)

function saveHandler() {
  emit('save', form.value)
}
</script>
