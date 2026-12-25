import { statusLabel, statusLabelKn } from '../../data/orders'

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
    <span className="inline-flex items-center gap-2 rounded-full bg-paper px-2.5 py-1 text-xs text-ink md:text-sm">
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status] || 'bg-ink'}`} />
      <span>
        {statusLabel(status)}
        <span className="kn mt-0.5 block text-xs">{statusLabelKn(status)}</span>
      </span>
    </span>
  )
}
