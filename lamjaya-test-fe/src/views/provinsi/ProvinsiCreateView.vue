<script setup lang="ts">
import BaseLayout from '@/components/BaseLayout.vue';
import { usePostProvinsi } from '@/services/provinsi.service';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const provinsi = ref({
  kode: '',
  nama: '',
  active: true,
})

const { mutate } = usePostProvinsi()

function createProvinsi() {
  mutate(provinsi.value, {
    onSuccess: () => {
      alert("Data created successfully")
      router.push({
        name: "provinsi"
      })
    },
    onError: () => {
      alert("Failed to create data")
    }
  })
}

</script>

<template>
  <BaseLayout>
    <p class="my-5 font-bold text-xl">Tambah Provinsi</p>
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
      <button @click="createProvinsi"
        class="bg-blue-500 text-white p-2 rounded-xl hover:cursor-pointer hover:bg-blue-700 transition duration-300">Create</button>
    </div>
  </BaseLayout>
</template>