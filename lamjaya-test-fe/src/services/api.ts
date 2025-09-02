import { QueryClient } from "@tanstack/vue-query"

export const BASE_API = import.meta.env.VITE_API_URL

export const baseHeaders = () => {
  return {
    "Content-Type": "application/json"
  }
}

export const query = new QueryClient()