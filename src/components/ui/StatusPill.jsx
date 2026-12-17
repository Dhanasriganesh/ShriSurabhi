import { statusLabel } from '../../data/orders'

const dots = {
  pending: 'bg-saffron',
  confirmed: 'bg-brass',
  packed: 'bg-moss-soft',
  shipped: 'bg-ink',
  delivered: 'bg-moss',
  cancelled: 'bg-ink/30',
}

export default function StatusPill({ status }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-ink">
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status] || 'bg-ink'}`} />
      {statusLabel(status)}
    </span>
  )
}
