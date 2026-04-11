export type Priority = 'high' | 'medium' | 'low'
export type Status = 'todo' | 'in_progress' | 'done'

export type Task = {
  id: string
  title: string
  priority: Priority
  dueDate: string
  status: Status
  createdAt: string
}
