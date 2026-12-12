import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Eye, Package, PackagePlus, Pencil, Search, Trash2 } from 'lucide-react'
import { StatCard } from '../components/StatCard'
import { useProducts } from '../hooks/useProducts'
import type { Product } from '../types/product'

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function DashboardPage() {
  const { produtos, loading, error, carregarProdutos, remover } = useProducts()
  const location = useLocation()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todas')
  const [feedback, setFeedback] = useState(() => (location.state as { message?: string } | null)?.message ?? '')
  const [deletingId, setDeletingId] = useState('')
  const categories = useMemo(() => ['Todas', ...Array.from(new Set(produtos.map((p) => p.categoria))).sort()], [produtos])
  const filtered = useMemo(() => produtos.filter((p) => p.nome.toLowerCase().includes(search.toLowerCase()) && (category === 'Todas' || p.categoria === category)), [produtos, search, category])
  const totalUnits = produtos.reduce((sum, p) => sum + p.quantidade, 0)
  const lowStock = produtos.filter((p) => p.quantidade < 5).length

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`Tem certeza que deseja excluir "${product.nome}"? Esta ação não pode ser desfeita.`)) return
    setDeletingId(product.id)
    setFeedback('')
    try {
      await remover(product.id)
      setFeedback('Produto excluído com sucesso.')
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Não foi possível excluir o produto.')
    } finally {
      setDeletingId('')
    }
  }

  return <>
    <div className="page-heading"><div><div className="eyebrow">RESUMO DA OPERAÇÃO</div><h1>Visão geral</h1><p>Acompanhe seus produtos e tenha o estoque sob controle.</p></div><Link to="/produtos/novo" className="button button-primary"><PackagePlus size={17} /> Novo produto</Link></div>
    <section className="stats-grid">
      <StatCard label="Produtos cadastrados" value={produtos.length} helper="Itens no catálogo" icon={<Package size={21} />} tone="blue" />
      <StatCard label="Unidades em estoque" value={totalUnits.toLocaleString('pt-BR')} helper="Quantidade total disponível" icon={<ArrowUpRight size={21} />} tone="green" />
      <StatCard label="Estoque baixo" value={lowStock} helper="Produtos com menos de 5 unidades" icon={<AlertTriangle size={21} />} tone="orange" />
    </section>
    <section className="content-card">
      <div className="table-heading"><div><h2>Seus produtos</h2><p>Consulte, edite e gerencie os itens cadastrados.</p></div><span className="count-pill">{produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}</span></div>
      <div className="filters"><div className="search-box"><Search size={17} /><input aria-label="Buscar produto por nome" placeholder="Buscar produto pelo nome..." value={search} onChange={(e) => setSearch(e.target.value)} /></div><select aria-label="Filtrar por categoria" value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((c) => <option key={c}>{c}</option>)}</select></div>
      {feedback && <div className="notice notice-success">{feedback}</div>}
      {error && <div className="notice notice-error">{error} <button className="text-button" onClick={() => void carregarProdutos()}>Tentar novamente</button></div>}
      {loading ? <div className="loading-state"><span className="spinner" />Carregando produtos...</div> : filtered.length === 0 ? <div className="empty-state"><div className="empty-icon"><Package size={25} /></div><strong>{produtos.length === 0 ? 'Nenhum produto cadastrado' : 'Nenhum resultado encontrado'}</strong><p>{produtos.length === 0 ? 'Comece adicionando o primeiro produto ao seu estoque.' : 'Tente alterar o termo de busca ou o filtro de categoria.'}</p>{produtos.length === 0 && <Link to="/produtos/novo" className="button button-primary">Cadastrar primeiro produto</Link>}</div> : <div className="table-wrap"><table><thead><tr><th>PRODUTO</th><th>CATEGORIA</th><th>PREÇO</th><th>ESTOQUE</th><th>SKU</th><th className="actions-heading">AÇÕES</th></tr></thead><tbody>{filtered.map((p) => <tr key={p.id}><td><div className="product-cell"><span className="product-thumb">{p.nome.slice(0, 1).toUpperCase()}</span><span><strong>{p.nome}</strong><small>{p.descricao}</small></span></div></td><td><span className="category-tag">{p.categoria}</span></td><td className="price-cell">{money(p.preco)}</td><td><span className={`stock-badge ${p.quantidade < 5 ? 'low' : 'normal'}`}><span />{p.quantidade} un.</span></td><td className="sku-cell">{p.sku}</td><td><div className="row-actions"><Link to={`/produtos/${p.id}`} title="Visualizar" aria-label={`Visualizar ${p.nome}`} className="icon-button"><Eye size={16} /></Link><Link to={`/produtos/${p.id}/editar`} title="Editar" aria-label={`Editar ${p.nome}`} className="icon-button"><Pencil size={16} /></Link><button title="Excluir" aria-label={`Excluir ${p.nome}`} className="icon-button danger" disabled={deletingId === p.id} onClick={() => void handleDelete(p)}>{deletingId === p.id ? <span className="mini-spinner" /> : <Trash2 size={16} />}</button></div></td></tr>)}</tbody></table></div>}
      {!loading && filtered.length > 0 && <div className="table-foot"><span>Exibindo {filtered.length} de {produtos.length} produtos</span><span><ArrowDownRight size={14} /> Dados sincronizados com a API</span></div>}
    </section>
  </>
}
