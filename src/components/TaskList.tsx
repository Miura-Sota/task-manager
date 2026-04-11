import type { Task, Status } from '../types'

const priorityLabel: Record<Task['priority'], string> = {
  high: '高',
  medium: '中',
  low: '低',
}

const priorityClass: Record<Task['priority'], string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-blue-100 text-blue-700',
}

const statusLabel: Record<Status, string> = {
  todo: '未着手',
  in_progress: '進行中',
  done: '完了',
}

type Props = {
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: Status) => void
}

export function TaskList({ tasks, onEdit, onDelete, onStatusChange }: Props) {
  if (tasks.length === 0) {
    return <p className="text-center text-gray-400 py-12">タスクがありません</p>
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map(task => (
        <li
          key={task.id}
          className="flex flex-wrap items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg"
        >
          <span className="flex-1 min-w-32 text-sm text-gray-800">{task.title}</span>
          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${priorityClass[task.priority]}`}>
            {priorityLabel[task.priority]}
          </span>
          <span className="text-xs text-gray-400">{task.dueDate || '期限なし'}</span>
          <select
            value={task.status}
            onChange={e => onStatusChange(task.id, e.target.value as Status)}
            className="px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {(Object.keys(statusLabel) as Status[]).map(s => (
              <option key={s} value={s}>{statusLabel[s]}</option>
            ))}
          </select>
          <button
            onClick={() => onEdit(task)}
            className="text-xs px-3 py-1 text-blue-600 border border-blue-300 rounded-md hover:bg-blue-50"
          >
            編集
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-xs px-3 py-1 text-red-600 border border-red-300 rounded-md hover:bg-red-50"
          >
            削除
          </button>
        </li>
      ))}
    </ul>
  )
}
