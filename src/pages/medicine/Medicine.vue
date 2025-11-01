<template #actions="{ item }">
  <MainLayout>
    <section class="space-y-5">
      <!-- Header -->
      <div class="flex justify-between items-center">
        <h1 class="text-2xl font-semibold">Daftar Obat</h1>
        <button @click="openAddModal" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Tambah Obat
        </button>
      </div>


      <DataTable :columns="columns" :data="medicine" :meta="meta" :showDetailButton="true" @edit="openEditModal"
        @delete="deleteMedicine" @detail="openDetailModal" @prev="prevPage" @next="nextPage" @search="handleSearch" />


      <MedicineDetailModal :isOpen="isDetailOpen" :data="selectedDetail" @close="isDetailOpen = false" />

      <!-- Modal -->
      <MedicineModal :isOpen="isModalOpen" :isEdit="isEdit" :data="selectedMedicine" @close="closeModal"
        @save="saveMedicine" />
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import DataTable from '@/components/DataTable.vue'
import api from '@/services/api'
import MedicineModal from './MedicineModal.vue'
import MedicineDetailModal from './MedicineDetailModal.vue'

const isDetailOpen = ref(false)
const selectedDetail = ref<Medicine | null>(null)

/* ---------------- Kolom Tabel ---------------- */
const columns = [
  { label: 'Nama Obat', key: 'name' },
  { label: 'Deskripsi', key: 'description' },
  { label: 'Harga', key: 'price' }
]

/* ---------------- Interface ---------------- */
interface Medicine {
  id: number
  name: string
  description: string
  price: number
  suplierId: number
  categoryId: number
}

/* ---------------- State ---------------- */
const medicine = ref<Medicine[]>([])
const selectedMedicine = ref<Medicine | null>(null)
const isEdit = ref(false)
const meta = ref({ page: 1, limit: 10, totalPages: 1 })
const isModalOpen = ref(false)
const search = ref('')

/* ---------------- Fetch Data ---------------- */
async function fetchMedicine(page = 1) {
  const res = await api.get('/medicine', {
    params: {
      page,
      limit: meta.value.limit,
      search: search.value || '',
    },
  })

  // Simpan price dalam bentuk angka
  medicine.value = res.data.data
  meta.value = res.data.meta
}





/* ---------------- Pencarian ---------------- */
function handleSearch(query: string) {
  search.value = query
  meta.value.page = 1
  fetchMedicine()
}

/* ---------------- Modal ---------------- */
const openAddModal = () => {
  isEdit.value = false
  selectedMedicine.value = null
  isModalOpen.value = true
}

const openEditModal = (item: Medicine) => {
  isEdit.value = true
  selectedMedicine.value = item
  isModalOpen.value = true
}

const openDetailModal = (item: Medicine) => {
  selectedDetail.value = item
  isDetailOpen.value = true
}


const closeModal = () => (isModalOpen.value = false)

/* ---------------- Simpan ---------------- */
const saveMedicine = async (data: Medicine) => {
  if (isEdit.value && selectedMedicine.value) {
    await api.put(`/medicine/${selectedMedicine.value.id}`, data)
  } else {
    await api.post('/medicine', data)
  }
  await fetchMedicine()
  closeModal()
}

/* ---------------- Hapus ---------------- */
const deleteMedicine = async (item: Medicine) => {
  if (confirm(`Hapus obat ${item.name}?`)) {
    await api.delete(`/medicine/${item.id}`)
    await fetchMedicine()
  }
}

/* ---------------- Pagination ---------------- */
const prevPage = () => {
  if (meta.value.page > 1) fetchMedicine(meta.value.page - 1)
}

const nextPage = () => {
  if (meta.value.page < meta.value.totalPages) fetchMedicine(meta.value.page + 1)
}

/* ---------------- Lifecycle ---------------- */
onMounted(fetchMedicine)
</script>
