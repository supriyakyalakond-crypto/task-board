import { useDroppable } from '@dnd-kit/core'
import type { Task } from '../../hooks/useTasks'
import { TaskCard } from './TaskCard'

interface ColumnProps {
    id: string
    title: string
    tasks: Task[]
    count: number
    onTaskClick: (task: Task) => void
}

export const Column = ({ id, title, tasks, count, onTaskClick }: ColumnProps) => {
    const { setNodeRef } = useDroppable({
        id: id
    })

    return (
        <div className="flex-1 min-w-[300px] flex flex-col h-full">
            <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                    <h2 className="font-semibold text-lg text-slate-200">{title}</h2>
                    <span className="bg-surface border border-white/5 text-secondary text-xs px-2 py-0.5 rounded-full">
                        {count}
                    </span>
                </div>
            </div>

            <div
                ref={setNodeRef}
                className="flex-1 bg-white/5 rounded-2xl p-4 flex flex-col gap-3 overflow-y-auto"
            >
                {tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onClick={() => onTaskClick(task)}
                    />
                ))}
            </div>
        </div>
    )
}
