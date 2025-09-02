import { useMutation, useQuery } from "@tanstack/vue-query"
import { BASE_API, baseHeaders } from "./api"

const useGetProvinsi = () => {
  return useQuery({
    queryKey: ["QKEY_PROVINSI"],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/provinsi`)
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

const useGetByIdProvinsi = (id: string) => {
  return useQuery({
    queryKey: ["QKEY_PROVINSI", id],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/provinsi/${id}`)
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    },
    enabled: !!id
  })
}

const usePostProvinsi = () => {
  return useMutation({
    mutationFn: async (data: {
      kode: string,
      nama: string,
      active: boolean,
    }) => {
      const res = await fetch(`${BASE_API}/provinsi`, {
        method: "POST",
        headers: baseHeaders(),
        body: JSON.stringify(data)
      })
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

const usePutProvinsi = () => {
  return useMutation({
    mutationFn: async (data: {
      id: string,
      kode: string,
      nama: string,
      active: boolean
    }) => {
      const res = await fetch(`${BASE_API}/provinsi/${data.id}`, {
        method: "PUT",
        headers: baseHeaders(),
        body: JSON.stringify({
          kode: data.kode,
          nama: data.nama,
          active: data.active
        })
      })
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

const useDeleteProvinsi = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${BASE_API}/provinsi/${id}`, {
        method: "DELETE",
        headers: baseHeaders(),
      })
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    },
  })
}

export {
  useGetProvinsi,
  useGetByIdProvinsi,
  usePostProvinsi,
  usePutProvinsi,
  useDeleteProvinsi
}