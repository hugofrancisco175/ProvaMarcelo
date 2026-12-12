import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { DashboardPage } from './pages/DashboardPage'
import { ProductFormPage } from './pages/ProductFormPage'
import { ProductDetailsPage } from './pages/ProductDetailsPage'

function NotFound() {
  return <div className="empty-state content-card"><strong>Página não encontrada</strong><p>O endereço acessado não existe.</p><a href="/" className="button button-primary">Voltar ao início</a></div>
}

export default function App() {
  return <BrowserRouter><Routes><Route element={<AppLayout />}><Route path="/" element={<DashboardPage />} /><Route path="/produtos/novo" element={<ProductFormPage mode="create" />} /><Route path="/produtos/:id/editar" element={<ProductFormPage mode="edit" />} /><Route path="/produtos/:id" element={<ProductDetailsPage />} /><Route path="*" element={<NotFound />} /></Route></Routes></BrowserRouter>
}
