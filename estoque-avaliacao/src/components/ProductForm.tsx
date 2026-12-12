import { useEffect, useState, type FormEvent } from 'react'
import type { Product, ProductInput } from '../types/product'
import { Save } from 'lucide-react'

interface ProductFormProps {
  initialData?: Product
  onSubmit: (data: ProductInput) => Promise<void>
  submitting: boolean
  submitLabel: string
  existingProducts: Product[]
}

const emptyForm: ProductInput = { nome: '', descricao: '', categoria: '', preco: 0, quantidade: 0, sku: '', dataCadastro: new Date().toISOString().slice(0, 10) }

export function ProductForm({ initialData, onSubmit, submitting, submitLabel, existingProducts }: ProductFormProps) {
  const [form, setForm] = useState<ProductInput>(emptyForm)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (initialData) {
      setForm({ nome: initialData.nome, descricao: initialData.descricao, categoria: initialData.categoria, preco: initialData.preco, quantidade: initialData.quantidade, sku: initialData.sku, dataCadastro: initialData.dataCadastro })
    }
  }, [initialData])

  const update = (field: keyof ProductInput, value: string | number) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (form.nome.trim().length < 3) next.nome = 'Informe pelo menos 3 caracteres.'
    if (form.descricao.trim().length < 10) next.descricao = 'A descrição deve ter pelo menos 10 caracteres.'
    if (!form.categoria.trim()) next.categoria = 'Selecione uma categoria.'
    if (!Number.isFinite(Number(form.preco)) || Number(form.preco) <= 0) next.preco = 'O preço deve ser maior que zero.'
    if (!Number.isInteger(Number(form.quantidade)) || Number(form.quantidade) < 0) next.quantidade = 'Informe um número inteiro maior ou igual a zero.'
    if (!form.sku.trim()) next.sku = 'O SKU é obrigatório.'
    const skuExiste = existingProducts.some((p) => p.sku.toLowerCase() === form.sku.trim().toLowerCase() && p.id !== initialData?.id)
    if (skuExiste) next.sku = 'Este SKU já está cadastrado.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return
    await onSubmit({ ...form, nome: form.nome.trim(), descricao: form.descricao.trim(), categoria: form.categoria.trim(), sku: form.sku.trim().toUpperCase(), preco: Number(form.preco), quantidade: Number(form.quantidade) })
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-section-title"><span>01</span><div><strong>Informações do produto</strong><small>Preencha os dados principais do item.</small></div></div>
      <div className="form-grid">
        <label className="field field-wide">Nome do produto *<input value={form.nome} onChange={(e) => update('nome', e.target.value)} placeholder="Ex.: Teclado mecânico" />{errors.nome && <small className="field-error">{errors.nome}</small>}</label>
        <label className="field">Categoria *<select value={form.categoria} onChange={(e) => update('categoria', e.target.value)}><option value="">Selecione uma categoria</option><option>Periféricos</option><option>Monitores</option><option>Computadores</option><option>Acessórios</option><option>Armazenamento</option><option>Outros</option></select>{errors.categoria && <small className="field-error">{errors.categoria}</small>}</label>
        <label className="field">Código SKU *<input value={form.sku} onChange={(e) => update('sku', e.target.value)} placeholder="Ex.: TEC-001" />{errors.sku && <small className="field-error">{errors.sku}</small>}</label>
        <label className="field field-wide">Descrição *<textarea rows={4} value={form.descricao} onChange={(e) => update('descricao', e.target.value)} placeholder="Descreva as características do produto..." />{errors.descricao && <small className="field-error">{errors.descricao}</small>}</label>
      </div>
      <div className="form-section-title second"><span>02</span><div><strong>Preço e quantidade</strong><small>Defina os valores para controle do estoque.</small></div></div>
      <div className="form-grid two-columns">
        <label className="field">Preço (R$) *<div className="input-prefix"><span>R$</span><input type="number" min="0.01" step="0.01" value={form.preco || ''} onChange={(e) => update('preco', e.target.value === '' ? 0 : Number(e.target.value))} placeholder="0,00" /></div>{errors.preco && <small className="field-error">{errors.preco}</small>}</label>
        <label className="field">Quantidade em estoque *<input type="number" min="0" step="1" value={form.quantidade} onChange={(e) => update('quantidade', e.target.value === '' ? 0 : Number(e.target.value))} />{errors.quantidade && <small className="field-error">{errors.quantidade}</small>}</label>
      </div>
      <div className="form-actions"><span className="required-note">* Campos obrigatórios</span><button className="button button-primary" type="submit" disabled={submitting}><Save size={17} />{submitting ? 'Salvando...' : submitLabel}</button></div>
    </form>
  )
}
