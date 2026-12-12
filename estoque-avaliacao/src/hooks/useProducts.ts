import { useCallback, useEffect, useState } from 'react'
import { productService } from '../services/productService'
import type { Product, ProductInput } from '../types/product'

export function useProducts() {
  const [produtos, setProdutos] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const carregarProdutos = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const dados = await productService.listar()
      setProdutos(dados)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar produtos.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void carregarProdutos()
  }, [carregarProdutos])

  const adicionar = async (dados: ProductInput) => {
    const novo = await productService.criar(dados)
    setProdutos((atuais) => [...atuais, novo])
    return novo
  }

  const atualizar = async (id: string, dados: ProductInput) => {
    const atualizado = await productService.atualizar(id, dados)
    setProdutos((atuais) => atuais.map((produto) => produto.id === id ? atualizado : produto))
    return atualizado
  }

  const remover = async (id: string) => {
    await productService.excluir(id)
    setProdutos((atuais) => atuais.filter((produto) => produto.id !== id))
  }

  return { produtos, loading, error, carregarProdutos, adicionar, atualizar, remover }
}
