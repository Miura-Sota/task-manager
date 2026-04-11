import { useState } from 'react'
import { useTasks } from './hooks/useTasks'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import type { Task, Status, Priority } from './types'

const statusFilters: { label: string; value: Status | 'all' }[] = [
  { label: '全て', value: 'all' },
  { label: '未着手', value: 'todo' },
  { label: '進行中', value: 'in_progress' },
  { label: '完了', value: 'done' },
]

const priorityFilters: { label: string; value: Priority | 'all' }[] = [
  { label: '全て', value: 'all' },
  { label: '高', value: 'high' },
  { label: '中', value: 'medium' },
  { label: '低', value: 'low' },
]

const sortOptions: { label: string; value: string }[] = [
  { label: '作成日', value: 'createdAt' },
  { label: '期限', value: 'dueDate' },
  { label: '優先度', value: 'priority' },
]

const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 }

export default function App() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks()
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [statusFilter, setStatusFilter] = useState<Status | 'all'>('all')
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all')
  const [sortBy, setSortBy] = useState<string>('createdAt')

  const handleSubmit = (data: { title: string; priority: Task['priority']; dueDate: string }) => {
    if (editingTask) {
      updateTask(editingTask.id, data)
      setEditingTask(null)
    } else {
      addTask(data)
    }
  }

  const filteredTasks = tasks
    .filter(t => statusFilter === 'all' || t.status === statusFilter)
    .filter(t => priorityFilter === 'all' || t.priority === priorityFilter)
    .sort((a, b) => {
      if (sortBy === 'priority') return priorityOrder[a.priority] - priorityOrder[b.priority]
      if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return 0
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return a.dueDate.localeCompare(b.dueDate)
      }
      return b.createdAt.localeCompare(a.createdAt)
    })

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">タスク管理</h1>

        <div className="mb-4">
          <TaskForm
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancel={() => setEditingTask(null)}
          />
        </div>

        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-500">ステータス</span>
            <div className="flex gap-2">
              {statusFilters.map(f => (
                <button
                  key={f.value}
                  onClick={() => setStatusFilter(f.value)}
                  className={`px-3 py-1 text-sm rounded-full border ${
                    statusFilter === f.value
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-500">優先度</span>
            <div className="flex gap-2">
              {priorityFilters.map(f => (
                <button
                  key={f.value}
                  onClick={() => setPriorityFilter(f.value)}
                  className={`px-3 py-1 text-sm rounded-full border ${
                    priorityFilter === f.value
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1 ml-auto">
            <span className="text-xs text-gray-500">並び替え</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-3 py-1 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sortOptions.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        <TaskList
          tasks={filteredTasks}
          onEdit={task => setEditingTask(task)}
          onDelete={deleteTask}
          onStatusChange={(id, status) => updateTask(id, { status })}
        />
      </div>
    </div>
  )
}
