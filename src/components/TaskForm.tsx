import { useState, useEffect } from 'react'
import type { Priority, Task } from '../types'

type Props = {
  onSubmit: (data: { title: string; priority: Priority; dueDate: string }) => void
  editingTask?: Task | null
  onCancel?: () => void
}

export function TaskForm({ onSubmit, editingTask, onCancel }: Props) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setPriority(editingTask.priority)
      setDueDate(editingTask.dueDate)
    } else {
      setTitle('')
      setPriority('medium')
      setDueDate('')
    }
  }, [editingTask])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title: title.trim(), priority, dueDate })
    setTitle('')
    setPriority('medium')
    setDueDate('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <input
        type="text"
        placeholder="タスクを入力..."
        value={title}
        onChange={e => setTitle(e.target.value)}
        className="flex-1 min-w-40 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={priority}
        onChange={e => setPriority(e.target.value as Priority)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="high">高</option>
        <option value="medium">中</option>
        <option value="low">低</option>
      </select>
      <input
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
      >
        {editingTask ? '保存' : '追加'}
      </button>
      {editingTask && onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300"
        >
          キャンセル
        </button>
      )}
    </form>
  )
}
