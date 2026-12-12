import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, ClipboardList, Package, Pencil, Tag } from 'lucide-react'
import { productService } from '../services/productService'
import type { Product } from '../types/product'

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    if (!id) { setError('Identificador inválido.'); setLoading(false); return }
    productService.buscarPorId(id).then((data) => { if (active) setProduct(data) }).catch(() => { if (active) setError('Produto não encontrado. O registro solicitado não existe ou foi removido.') }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])
  if (loading) return <div className="loading-state page-loading"><span className="spinner" />Carregando detalhes...</div>
  if (error || !product) return <div className="empty-state content-card"><strong>Registro não encontrado</strong><p>{error}</p><Link to="/" className="button button-secondary">Voltar para produtos</Link></div>
  return <>
    <div className="breadcrumb"><Link to="/">Produtos</Link><span>/</span><span>Detalhes</span></div>
    <div className="page-heading"><div><div className="eyebrow">DETALHES DO PRODUTO</div><h1>{product.nome}</h1><p>Visualize todas as informações deste registro.</p></div><div className="heading-actions"><Link to="/" className="button button-secondary"><ArrowLeft size={16} /> Voltar</Link><Link to={`/produtos/${product.id}/editar`} className="button button-primary"><Pencil size={16} /> Editar produto</Link></div></div>
    <section className="details-card"><div className="details-banner"><span className="details-product-icon"><Package size={32} /></span><div><span className="category-tag">{product.categoria}</span><h2>{product.nome}</h2><p>{product.descricao}</p></div></div><div className="details-grid"><div className="detail-item"><span><Tag size={16} /> CÓDIGO SKU</span><strong>{product.sku}</strong></div><div className="detail-item"><span><ClipboardList size={16} /> PREÇO</span><strong>{money(product.preco)}</strong></div><div className="detail-item"><span><Package size={16} /> QUANTIDADE EM ESTOQUE</span><strong>{product.quantidade} unidades</strong><small className={product.quantidade < 5 ? 'low-text' : 'good-text'}>{product.quantidade < 5 ? 'Atenção: estoque baixo' : 'Estoque em nível adequado'}</small></div><div className="detail-item"><span><CalendarDays size={16} /> DATA DE CADASTRO</span><strong>{new Date(`${product.dataCadastro}T00:00:00`).toLocaleDateString('pt-BR')}</strong></div></div></section>
  </>
}
