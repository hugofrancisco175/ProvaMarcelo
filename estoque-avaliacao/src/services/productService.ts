import type { Product, ProductInput } from '../types/product'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
const ENDPOINT = `${API_URL}/produtos`

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Não foi possível concluir a operação (HTTP ${response.status}).`)
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const productService = {
  async listar(): Promise<Product[]> {
    const response = await fetch(ENDPOINT)
    return handleResponse<Product[]>(response)
  },

  async buscarPorId(id: string): Promise<Product> {
    const response = await fetch(`${ENDPOINT}/${encodeURIComponent(id)}`)
    return handleResponse<Product>(response)
  },

  async criar(produto: ProductInput): Promise<Product> {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(produto),
    })
    return handleResponse<Product>(response)
  },

  async atualizar(id: string, produto: ProductInput): Promise<Product> {
    const response = await fetch(`${ENDPOINT}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(produto),
    })
    return handleResponse<Product>(response)
  },

  async excluir(id: string): Promise<void> {
    const response = await fetch(`${ENDPOINT}/${encodeURIComponent(id)}`, { method: 'DELETE' })
    await handleResponse<void>(response)
  },
}
