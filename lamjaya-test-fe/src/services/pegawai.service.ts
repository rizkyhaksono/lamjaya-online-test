import { useMutation, useQuery } from "@tanstack/vue-query"
import { BASE_API, baseHeaders } from "./api"

const useGetPegawai = () => {
  return useQuery({
    queryKey: ["QKEY_PEGAWAI"],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/pegawai`)
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

const useGetByIdPegawai = (id: string) => {
  return useQuery({
    queryKey: ["QKEY_PEGAWAI", id],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/pegawai/${id}`)
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    },
    enabled: !!id
  })
}

const usePostPegawai = () => {
  return useMutation({
    mutationFn: async (data: {
      nama: string,
      tempat_lahir: string,
      tanggal_lahir: Date,
      jenis_kelamin: string,
      agama: string,
      alamat: string,
      kelurahan_id: string,
      kecamatan_id: string,
      provinsi_id: string,
    }) => {
      const res = await fetch(`${BASE_API}/pegawai`, {
        method: "POST",
        headers: {
          ...baseHeaders,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      })
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

const usePutPegawai = () => {
  return useMutation({
    mutationFn: async (data: {
      id: string,
      kode: string,
      nama: string,
      active: boolean
    }) => {
      const res = await fetch(`${BASE_API}/pegawai/${data.id}`, {
        method: "PUT",
        headers: {
          ...baseHeaders,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      })
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

const useDeletePegawai = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${BASE_API}/pegawai/${id}`, {
        method: "DELETE",
        headers: baseHeaders()
      })
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

export {
  useGetPegawai,
  useGetByIdPegawai,
  usePostPegawai,
  usePutPegawai,
  useDeletePegawai
}