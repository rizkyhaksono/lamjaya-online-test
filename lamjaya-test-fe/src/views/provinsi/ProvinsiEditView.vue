<script setup lang="ts">
import BaseLayout from '@/components/BaseLayout.vue';
import {
  useGetByIdProvinsi,
  usePutProvinsi
} from '@/services/provinsi.service';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const provinsi = ref({
  id: '',
  kode: '',
  nama: '',
  active: true,
})

const { data } = useGetByIdProvinsi(router.currentRoute.value.params.id as string)
const { mutate } = usePutProvinsi()

function updateProvinsi() {
  mutate(provinsi.value, {
    onSuccess: () => {
      router.push({ name: 'provinsi' })
    }
  })
}

onMounted(() => {
  const id = router.currentRoute.value.params.id
  if (id) {
    provinsi.value.id = id as string
    provinsi.value.kode = data?.value?.kode
    provinsi.value.nama = data?.value?.nama
    provinsi.value.active = data?.value?.active
  }
})
</script>

<template>
  <BaseLayout>
    <p class="my-5 font-bold text-xl">Edit Provinsi</p>
    <div class="flex flex-col gap-2">
      <div class="flex gap-4">
        <label for="kode">Kode</label>
        <input type="text" v-model="provinsi.kode" placeholder="Kode" class="border border-gray-500 p-2">
      </div>
      <div class="flex gap-4">
        <label for="nama">Nama</label>
        <input type="text" v-model="provinsi.nama" placeholder="Nama" class="border border-gray-500 p-2">
      </div>
      <div class="flex gap-4">
        <label for="active">Active</label>
        <input type="checkbox" v-model="provinsi.active" placeholder="active" class="border border-gray-500">
      </div>
      <button @click="updateProvinsi"
        class="bg-blue-500 text-white p-2 rounded-xl hover:cursor-pointer hover:bg-blue-700 transition duration-300">Update</button>
    </div>
  </BaseLayout>
</template>