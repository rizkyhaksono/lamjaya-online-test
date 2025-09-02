<script setup lang="ts">
import BaseLayout from '@/components/BaseLayout.vue';
import {
  useGetPegawai,
  useDeletePegawai
} from '@/services/pegawai.service';

const { data, isLoading, refetch } = useGetPegawai();
const { mutate: deletePegawai } = useDeletePegawai();


function handleDelete(id: string) {
  if (confirm("Are you sure you want to delete this data?")) {
    deletePegawai(id, {
      onSuccess: () => {
        alert("Data deleted successfully");
        refetch();
      },
      onError: () => {
        alert("Failed to delete data");
      }
    });
  }
}

</script>

<template>
  <BaseLayout>
    <p class="my-5 font-bold text-xl">Data Pegawai</p>

    <table class="w-full text-sm text-left rtl:text-right text-gray-500">
      <thead class="text-xs text-black uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
        <tr>
          <th class="p-2 text-white bg-gray-500 border">Kode</th>
          <th class="p-2 text-white bg-gray-500 border">Nama</th>
          <th class="p-2 text-white bg-gray-500 border">Active</th>
          <th class="p-2 text-white bg-gray-500 border">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="value in data" :key="value.id">
          <td class="p-2 border border-gray-300">{{ value.kode }}</td>
          <td class="p-2 border border-gray-300">{{ value.nama }}</td>
          <td class="p-2 border border-gray-300">{{ value.active }}</td>
          <td class="flex flex-row gap-2 p-2 border border-gray-300">
            <RouterLink :to="`/provinsi/edit/${value.id}`">
              <button
                class="bg-blue-500 text-white p-2 rounded-xl hover:cursor-pointer hover:bg-blue-700 transition duration-300">Edit</button>
            </RouterLink>
            <button
              class="bg-red-500 text-white p-2 rounded-xl hover:cursor-pointer hover:bg-red-700 transition duration-300"
              @click="handleDelete(value.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </BaseLayout>
</template>