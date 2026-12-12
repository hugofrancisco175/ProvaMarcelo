export interface Product {
  id: string
  nome: string
  descricao: string
  categoria: string
  preco: number
  quantidade: number
  sku: string
  dataCadastro: string
}

export type ProductInput = Omit<Product, 'id'>
