import { useState } from 'react'
import { DndContext, type DragEndEvent, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core'
import { Column } from './Column'
import { useTasks, type Task, type TaskStatus } from '../../hooks/useTasks'
import { TaskCard } from './TaskCard'
import { Plus } from 'lucide-react'
import { EditTaskModal } from './EditTaskModal'

export const Board = () => {
    const { tasks, updateTaskStatus, addTask, updateTask, deleteTask } = useTasks()
    const [activeTask, setActiveTask] = useState<Task | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTask, setEditingTask] = useState<Task | null>(null)

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    )

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event

        if (over && active.id !== over.id) {
            const taskId = active.id as string
            const newStatus = over.id as TaskStatus

            // Only update if status changed
            const task = tasks.find(t => t.id === taskId)
            if (task && task.status !== newStatus) {
                updateTaskStatus(taskId, newStatus)
            }
        }

        setActiveTask(null)
    }

    const handleDragStart = (event: any) => {
        setActiveTask(event.active.data.current)
    }

    const columns: { id: TaskStatus; title: string }[] = [
        { id: 'todo', title: 'To Do' },
        { id: 'in-progress', title: 'In Progress' },
        { id: 'done', title: 'Done' }
    ]

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        Project Board
                    </h1>
                    <p className="text-secondary mt-1">Manage your tasks and workflow</p>
                </div>
                <button
                    onClick={() => {
                        setEditingTask(null)
                        setIsModalOpen(true)
                    }}
                    className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors font-medium shadow-lg shadow-primary/20"
                >
                    <Plus className="w-5 h-5" />
                    New Task
                </button>
            </div>

            <DndContext
                sensors={sensors}
                onDragEnd={handleDragEnd}
                onDragStart={handleDragStart}
            >
                <div className="flex gap-6 h-full overflow-x-auto pb-4">
                    {columns.map(col => (
                        <Column
                            key={col.id}
                            id={col.id}
                            title={col.title}
                            tasks={tasks.filter(t => t.status === col.id)}
                            count={tasks.filter(t => t.status === col.id).length} // Fixed: pass current tasks array
                            onTaskClick={(task) => {
                                setEditingTask(task)
                                setIsModalOpen(true)
                            }}
                        />
                    ))}
                </div>

                <DragOverlay>
                    {activeTask ? <TaskCard task={activeTask} onClick={() => { }} /> : null}
                </DragOverlay>
            </DndContext>

            {isModalOpen && (
                <EditTaskModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={async (data) => {
                        if (editingTask) {
                            await updateTask(editingTask.id, data)
                        } else {
                            await addTask(data.title, data.description, data.status, data.due_date)
                        }
                        setIsModalOpen(false)
                    }}
                    onDelete={editingTask ? async () => {
                        await deleteTask(editingTask.id)
                        setIsModalOpen(false)
                    } : undefined}
                    initialData={editingTask}
                />
            )}
        </div>
    )
}
