import { useMutation, useQuery } from "@tanstack/vue-query"
import { BASE_API, baseHeaders } from "./api"

const useGetKecamatan = () => {
  return useQuery({
    queryKey: ["QKEY_KECAMATAN"],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/kecamatan`)
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

const useGetByIdKecamatan = (id: string) => {
  return useQuery({
    queryKey: ["QKEY_KECAMATAN", id],
    queryFn: async () => {
      const res = await fetch(`${BASE_API}/kecamatan/${id}`)
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    },
    enabled: !!id
  })
}

const usePostKecamatan = () => {
  return useMutation({
    mutationFn: async (data: {
      kode: string,
      nama: string,
      active: boolean
    }) => {
      const res = await fetch(`${BASE_API}/kecamatan`, {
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

const usePutKecamatan = () => {
  return useMutation({
    mutationFn: async (data: {
      id: string,
      kode: string,
      nama: string,
      active: boolean
    }) => {
      const res = await fetch(`${BASE_API}/kecamatan/${data.id}`, {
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

const useDeleteKecamatan = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${BASE_API}/kecamatan/${id}`, {
        method: "DELETE",
        headers: baseHeaders()
      })
      if (!res.ok) return Error("Failed to fetch")
      return res.json();
    }
  })
}

export {
  useGetKecamatan,
  useGetByIdKecamatan,
  usePostKecamatan,
  usePutKecamatan,
  useDeleteKecamatan
}