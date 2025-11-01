<template>
  <!-- Gunakan komponen modal umum -->
  <ModalForm
    :isOpen="isOpen"
    :title="isEdit ? 'Edit Obat' : 'Tambah Obat'"
    @close="$emit('close')"
    @save="saveHandler"
  >
    <!-- Isi Form -->
    <div class="space-y-4">
      <!-- Nama Obat -->
      <div>
        <label class="block text-sm font-medium mb-1">Nama Obat</label>
        <input
          v-model="form.name"
          type="text"
          placeholder="Masukkan nama obat"
          class="w-full border rounded px-3 py-2"
        />
      </div>

      <!-- Deskripsi -->
      <div>
        <label class="block text-sm font-medium mb-1">Deskripsi</label>
        <input
          v-model="form.description"
          type="text"
          placeholder="Masukkan deskripsi obat"
          class="w-full border rounded px-3 py-2"
        />
      </div>

      <!-- Harga -->
      <div>
        <label class="block text-sm font-medium mb-1">Harga</label>
        <input
          v-model.number="form.price"
          type="number"
          placeholder="Masukkan harga obat"
          class="w-full border rounded px-3 py-2"
        />
      </div>

      <!-- Suplier -->
      <div>
        <label class="block text-sm font-medium mb-1">Suplier</label>
        <select
          v-model.number="form.suplierId"
          class="w-full border rounded px-3 py-2"
        >
          <option disabled value="">Pilih suplier</option>
          <option v-for="sup in supliers" :key="sup.id" :value="sup.id">
            {{ sup.name }}
          </option>
        </select>
      </div>

      <!-- Kategori -->
      <div>
        <label class="block text-sm font-medium mb-1">Kategori</label>
        <select
          v-model.number="form.categoryId"
          class="w-full border rounded px-3 py-2"
        >
          <option disabled value="">Pilih kategori</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>
      </div>
    </div>
  </ModalForm>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import ModalForm from '@/components/ModalForm.vue'
import api from '@/services/api'

/* ---------------------------------- Interface ---------------------------------- */
interface Medicine {
  id?: number
  name: string
  description: string
  price: number
  suplierId: number | null
  categoryId: number | null
}

/* ---------------------------------- Props & Emits ---------------------------------- */
const props = defineProps<{
  isOpen: boolean
  isEdit: boolean
  data?: Medicine | null
}>()

const emit = defineEmits(['save', 'close'])

/* ---------------------------------- State ---------------------------------- */
const form = ref<Medicine>({
  name: '',
  description: '',
  price: 0,
  suplierId: null,
  categoryId: null,
})

const supliers = ref<{ id: number; name: string }[]>([])
const categories = ref<{ id: number; name: string }[]>([])

/* ---------------------------------- Watcher ---------------------------------- */
// Saat modal dibuka dan ada data (mode edit), isi form dengan data tersebut
watch(
  () => props.data,
  (val) => {
    if (val) {
      form.value = { ...val }
    } else {
      form.value = {
        name: '',
        description: '',
        price: 0,
        suplierId: null,
        categoryId: null,
      }
    }
  },
  { immediate: true }
)

/* ---------------------------------- API Calls ---------------------------------- */
// Ambil daftar suplier & kategori untuk dropdown
onMounted(async () => {
  const [supRes, catRes] = await Promise.all([
    api.get('/suplier'),
    api.get('/category'),
  ])
  supliers.value = supRes.data.data
  categories.value = catRes.data.data
})

/* ---------------------------------- Event Save ---------------------------------- */
function saveHandler() {
  emit('save', form.value)
}
</script>
