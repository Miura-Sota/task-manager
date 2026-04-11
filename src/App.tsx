import { useState } from 'react'
import { useTasks } from './hooks/useTasks'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import type { Task, Status } from './types'

const statusFilters: { label: string; value: Status | 'all' }[] = [
  { label: '全て', value: 'all' },
  { label: '未着手', value: 'todo' },
  { label: '進行中', value: 'in_progress' },
  { label: '完了', value: 'done' },
]

export default function App() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks()
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [statusFilter, setStatusFilter] = useState<Status | 'all'>('all')

  const handleSubmit = (data: { title: string; priority: Task['priority']; dueDate: string }) => {
    if (editingTask) {
      updateTask(editingTask.id, data)
      setEditingTask(null)
    } else {
      addTask(data)
    }
  }

  const filteredTasks = statusFilter === 'all'
    ? tasks
    : tasks.filter(t => t.status === statusFilter)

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

        <div className="flex gap-2 mb-4">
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
