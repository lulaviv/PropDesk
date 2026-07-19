export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    open: 'bg-blue-100 text-blue-700 border-blue-200',
    in_progress: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    resolved: 'bg-green-100 text-green-700 border-green-200',
    closed: 'bg-slate-100 text-slate-600 border-slate-200',
  }
  const labels: Record<string, string> = {
    open: 'Open',
    in_progress: 'In Progress',
    resolved: 'Resolved',
    closed: 'Closed',
  }
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${styles[status] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
      {labels[status] || status}
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: string }) {
  const styles: Record<string, string> = {
    low: 'text-slate-400',
    normal: 'text-blue-600',
    high: 'text-orange-500',
    urgent: 'text-red-600 font-semibold',
  }
  const label = priority === 'urgent'
    ? '▲ Emergency'
    : `● ${priority.charAt(0).toUpperCase() + priority.slice(1)}`
  return (
    <span className={`text-xs ${styles[priority] || 'text-slate-400'}`}>{label}</span>
  )
}
