import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { ProductForm } from '../components/ProductForm'
import { useProducts } from '../hooks/useProducts'
import { productService } from '../services/productService'
import type { Product, ProductInput } from '../types/product'
import { useEffect } from 'react'

export function ProductFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { produtos, adicionar, atualizar, loading } = useProducts()
  const [initialData, setInitialData] = useState<Product | undefined>()
  const [fetching, setFetching] = useState(mode === 'edit')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (mode !== 'edit' || !id) return
    let active = true
    productService.buscarPorId(id).then((product) => { if (active) setInitialData(product) }).catch(() => { if (active) setNotFound(true) }).finally(() => { if (active) setFetching(false) })
    return () => { active = false }
  }, [id, mode])

  const handleSubmit = async (data: ProductInput) => {
    setSubmitting(true)
    setError('')
    try {
      if (mode === 'create') await adicionar(data)
      else if (id) await atualizar(id, data)
      navigate('/', { state: { message: mode === 'create' ? 'Produto cadastrado com sucesso.' : 'Produto atualizado com sucesso.' } })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível salvar o produto.')
    } finally {
      setSubmitting(false)
    }
  }

  if (mode === 'edit' && (fetching || loading)) return <div className="loading-state page-loading"><span className="spinner" />Carregando dados do produto...</div>
  if (notFound) return <div className="empty-state content-card"><strong>Produto não encontrado</strong><p>O registro solicitado não existe ou foi removido.</p><Link to="/" className="button button-secondary">Voltar para produtos</Link></div>

  return <>
    <div className="breadcrumb"><Link to="/">Produtos</Link><span>/</span><span>{mode === 'create' ? 'Novo produto' : 'Editar produto'}</span></div>
    <div className="page-heading form-page-heading"><div><div className="eyebrow">{mode === 'create' ? 'NOVO CADASTRO' : 'ATUALIZAÇÃO DE DADOS'}</div><h1>{mode === 'create' ? 'Adicionar produto' : 'Editar produto'}</h1><p>{mode === 'create' ? 'Inclua um novo item no catálogo do seu estoque.' : 'Atualize as informações do produto selecionado.'}</p></div><Link to="/" className="button button-secondary"><ArrowLeft size={16} /> Voltar</Link></div>
    {error && <div className="notice notice-error">{error}</div>}
    <ProductForm initialData={initialData} onSubmit={handleSubmit} submitting={submitting} submitLabel={mode === 'create' ? 'Cadastrar produto' : 'Salvar alterações'} existingProducts={produtos} />
    <div className="form-tip"><CheckCircle2 size={17} /><span>Os campos marcados com * são obrigatórios. O código SKU deve ser único.</span></div>
  </>
}
