import { useMutation, useQuery } from "@tanstack/vue-query"
import { BASE_API, baseHeaders } from "./api"

const useGetKelurahan = () => {
  return useQuery({
    queryKey: ["QKEY_KELURAHAN"],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/kelurahan`)
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

const useGetByIdKelurahan = (id: string) => {
  return useQuery({
    queryKey: ["QKEY_KELURAHAN", id],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/kelurahan/${id}`)
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    },
    enabled: !!id
  })
}

const usePostKelurahan = () => {
  return useMutation({
    mutationFn: async (data: {
      kode: string,
      nama: string,
      nama_kecamatan: string,
      active: boolean
    }) => {
      const res = await fetch(`${BASE_API}/kelurahan`, {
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

const usePutKelurahan = () => {
  return useMutation({
    mutationFn: async (data: {
      id: string,
      kode: string,
      nama_kecamatan: string,
      active: boolean
    }) => {
      const res = await fetch(`${BASE_API}/kelurahan/${data.id}`, {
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

const useDeleteKelurahan = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${BASE_API}/kelurahan/${id}`, {
        method: "DELETE",
        headers: baseHeaders()
      })
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

export {
  useGetKelurahan,
  useGetByIdKelurahan,
  usePostKelurahan,
  usePutKelurahan,
  useDeleteKelurahan
}