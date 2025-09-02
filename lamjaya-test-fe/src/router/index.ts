import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ProvinsiView from '@/views/provinsi/ProvinsiView.vue'
import ProvinsiCreateView from '@/views/provinsi/ProvinsiCreateView.vue'
import ProvinsiEditView from '@/views/provinsi/ProvinsiEditView.vue'
import KecamatanView from '@/views/kecamatan/KecamatanView.vue'
import KelurahanView from '@/views/kelurahan/KelurahanView.vue'
import PegawaiView from '@/views/pegawai/PegawaiView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/provinsi',
      name: 'provinsi',
      component: ProvinsiView,
    },
    {
      path: '/provinsi/create',
      name: 'provinsi-create',
      component: ProvinsiCreateView,
    },
    {
      path: '/provinsi/edit/:id',
      name: 'provinsi-edit',
      component: ProvinsiEditView,
    },
    {
      path: '/pegawai',
      name: 'pegawai',
      component: PegawaiView,
    },
    {
      path: '/kelurahan',
      name: 'kelurahan',
      component: KelurahanView,
    },
    {
      path: '/kecamatan',
      name: 'kecamatan',
      component: KecamatanView,
    },
  ],
})

export default router
