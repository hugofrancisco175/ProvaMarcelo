import type { ReactNode } from 'react'
interface StatCardProps { label: string; value: string | number; helper: string; icon: ReactNode; tone: 'blue' | 'green' | 'orange' }
export function StatCard({ label, value, helper, icon, tone }: StatCardProps) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-helper">{helper}</div></article>
}
