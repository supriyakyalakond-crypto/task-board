import { useState, useEffect } from 'react'
import type { Task, TaskStatus } from '../../hooks/useTasks'
import { X, Calendar, Trash2 } from 'lucide-react'

interface TaskModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: { title: string; description: string; status: TaskStatus; due_date: string | null }) => Promise<void>
    onDelete?: () => Promise<void>
    initialData?: Task | null
}

export const EditTaskModal = ({ isOpen, onClose, onSubmit, onDelete, initialData }: TaskModalProps) => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [status, setStatus] = useState<TaskStatus>('todo')
    const [dueDate, setDueDate] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title)
            setDescription(initialData.description || '')
            setStatus(initialData.status)
            setDueDate(initialData.due_date ? new Date(initialData.due_date).toISOString().split('T')[0] : '')
        }
    }, [initialData])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        try {
            await onSubmit({
                title,
                description,
                status,
                due_date: dueDate || null
            })
        } catch (err: any) {
            setError(err.message || 'Failed to save task')
        } finally {
            setLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-6 border-b border-white/5">
                    <h2 className="text-xl font-semibold text-white">
                        {initialData ? 'Edit Task' : 'New Task'}
                    </h2>
                    <button onClick={onClose} className="text-secondary hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-muted mb-1">Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            required
                            className="w-full bg-background border border-white/5 rounded-lg px-3 py-2 text-white outline-none focus:border-primary/50 transition-colors"
                            placeholder="Task title"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted mb-1">Description</label>
                        <textarea
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            rows={3}
                            className="w-full bg-background border border-white/5 rounded-lg px-3 py-2 text-white outline-none focus:border-primary/50 transition-colors resize-none"
                            placeholder="Task details..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-muted mb-1">Status</label>
                            <select
                                value={status}
                                onChange={e => setStatus(e.target.value as TaskStatus)}
                                className="w-full bg-background border border-white/5 rounded-lg px-3 py-2 text-white outline-none focus:border-primary/50 transition-colors"
                            >
                                <option value="todo">To Do</option>
                                <option value="in-progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-muted mb-1">Due Date</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
                                <input
                                    type="date"
                                    value={dueDate}
                                    onChange={e => setDueDate(e.target.value)}
                                    className="w-full bg-background border border-white/5 rounded-lg pl-10 pr-3 py-2 text-white outline-none focus:border-primary/50 transition-colors [&::-webkit-calendar-picker-indicator]:invert"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/5">
                        {initialData && onDelete ? (
                            <button
                                type="button"
                                onClick={async () => {
                                    if (confirm('Are you sure?')) {
                                        setLoading(true)
                                        await onDelete()
                                        setLoading(false)
                                    }
                                }}
                                className="text-red-400 hover:text-red-300 text-sm font-medium flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-400/10 transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                                Delete
                            </button>
                        ) : <div></div>}

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                            >
                                {loading ? 'Saving...' : 'Save Task'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}
