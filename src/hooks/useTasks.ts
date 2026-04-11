import { useState, useEffect } from 'react'
import type { Task, Priority } from '../types'

const STORAGE_KEY = 'tasks'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (data: { title: string; priority: Priority; dueDate: string }) => {
    const task: Task = {
      id: crypto.randomUUID(),
      title: data.title,
      priority: data.priority,
      dueDate: data.dueDate,
      status: 'todo',
      createdAt: new Date().toISOString(),
    }
    setTasks(prev => [task, ...prev])
  }

  const updateTask = (id: string, data: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...data } : t)))
  }

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return { tasks, addTask, updateTask, deleteTask }
}
