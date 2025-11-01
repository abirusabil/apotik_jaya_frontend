<template>
  <MainLayout>
    <section class="space-y-5">
      <!-- Bagian Header -->
      <div class="flex justify-between items-center">
        <h1 class="text-2xl font-semibold">Daftar Suplier</h1>

        <!-- Tombol untuk membuka modal tambah suplier -->
        <button @click="openAddModal" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Tambah Suplier
        </button>
      </div>

      <!-- Komponen tabel data -->
      <DataTable :columns="columns" :data="supliers" :meta="meta" :showDetailButton="false" @edit="openEditModal"
        @delete="deleteSuplier" @prev="prevPage" @next="nextPage" @search="handleSearch" />


      <!-- Modal tambah / edit suplier -->
      <SuplierModal :isOpen="isModalOpen" :isEdit="isEdit" :data="selectedSuplier" @close="closeModal"
        @save="saveSuplier" />
    </section>
  </MainLayout>
</template>

<script setup lang="ts">
/* ---------------------------- Import Komponen & Modul ---------------------------- */
import { ref, onMounted } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import DataTable from '@/components/DataTable.vue'
import SuplierModal from './SuplierModal.vue'
import api from '@/services/api'

/* ---------------------------- Konfigurasi Kolom Tabel ---------------------------- */
const columns = [
  { label: 'Nama', key: 'name' },
  { label: 'Email', key: 'email' }
]

/* ---------------------------- Deklarasi Tipe Data ---------------------------- */
interface Suplier {
  id: number
  name: string
  email: string
}

/* ---------------------------- State / Variabel Reaktif ---------------------------- */
const supliers = ref<Suplier[]>([])             // Menyimpan daftar data suplier
const selectedSuplier = ref<Suplier | null>(null) // Menyimpan data suplier yang sedang diedit
const isEdit = ref(false)                       // Menandakan mode edit / tambah
const meta = ref({ page: 1, limit: 10, totalPages: 1 }) // Data pagination
const isModalOpen = ref(false)                  // Status modal (buka/tutup)
const search = ref('')                          // Kata kunci pencarian

/* ---------------------------- Fungsi Ambil Data dari Backend ---------------------------- */
async function fetchSupliers(page = 1) {
  // Mengambil data suplier dari backend dengan pagination dan pencarian
  const res = await api.get('/suplier', {
    params: {
      page,
      limit: meta.value.limit,
      search: search.value || '', // Kirim parameter search jika ada
    },
  })

  // Simpan hasil response ke state
  supliers.value = res.data.data
  meta.value = res.data.meta
}

/* ---------------------------- Fungsi Pencarian ---------------------------- */
function handleSearch(query: string) {
  search.value = query              // Simpan kata kunci pencarian
  meta.value.page = 1               // Reset halaman ke 1 setiap kali mencari
  fetchSupliers()                   // Panggil ulang data sesuai pencarian
}

/* ---------------------------- Fungsi Modal Tambah & Edit ---------------------------- */
// Buka modal tambah
const openAddModal = () => {
  isEdit.value = false
  selectedSuplier.value = null
  isModalOpen.value = true
}

// Buka modal edit dan isi data suplier yang dipilih
const openEditModal = (item: Suplier) => {
  isEdit.value = true
  selectedSuplier.value = item
  isModalOpen.value = true
}

// Tutup modal
const closeModal = () => (isModalOpen.value = false)

/* ---------------------------- Fungsi Simpan (Tambah/Edit) ---------------------------- */
const saveSuplier = async (data: Suplier) => {
  // Jika sedang edit → update data
  if (isEdit.value && selectedSuplier.value) {
    await api.put(`/suplier/${selectedSuplier.value.id}`, data)
  }
  // Jika tambah baru → post data
  else {
    await api.post('/suplier', data)
  }

  // Refresh data dan tutup modal
  await fetchSupliers()
  closeModal()
}

/* ---------------------------- Fungsi Hapus Data ---------------------------- */
const deleteSuplier = async (item: Suplier) => {
  if (confirm(`Hapus suplier ${item.name}?`)) {
    await api.delete(`/suplier/${item.id}`)
    await fetchSupliers() // Refresh data setelah hapus
  }
}

/* ---------------------------- Fungsi Navigasi Halaman ---------------------------- */
const prevPage = () => {
  if (meta.value.page > 1) fetchSupliers(meta.value.page - 1)
}

const nextPage = () => {
  if (meta.value.page < meta.value.totalPages) fetchSupliers(meta.value.page + 1)
}

/* ---------------------------- Lifecycle Hook ---------------------------- */
// Jalankan fetch data pertama kali saat komponen di-mount
onMounted(fetchSupliers)
</script>
