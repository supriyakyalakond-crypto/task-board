import { useDraggable } from '@dnd-kit/core'
import type { Task } from '../../hooks/useTasks'
import { Clock, User as UserIcon, MoreVertical } from 'lucide-react'

interface TaskCardProps {
    task: Task
    onClick: () => void
}

export const TaskCard = ({ task, onClick }: TaskCardProps) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: task.id,
        data: task
    })

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            onClick={onClick}
            className="bg-surface p-4 rounded-xl border border-white/5 shadow-sm hover:shadow-md hover:border-primary/50 transition-all cursor-grab active:cursor-grabbing group relative"
        >
            <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium text-white line-clamp-2">{task.title}</h3>
                <button className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity hover:text-white">
                    <MoreVertical className="w-4 h-4" />
                </button>
            </div>

            {task.description && (
                <p className="text-sm text-secondary mb-3 line-clamp-2">{task.description}</p>
            )}

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                <div className="flex items-center gap-2">
                    {task.assignee_id ? (
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary font-medium">
                            U
                        </div>
                    ) : (
                        <div className="w-6 h-6 rounded-full bg-surface border border-white/10 flex items-center justify-center">
                            <UserIcon className="w-3 h-3 text-secondary" />
                        </div>
                    )}
                </div>

                {task.due_date && (
                    <div className={`flex items-center gap-1 text-xs ${new Date(task.due_date) < new Date() ? 'text-red-400' : 'text-secondary'
                        }`}>
                        <Clock className="w-3 h-3" />
                        <span>{new Date(task.due_date).toLocaleDateString()}</span>
                    </div>
                )}
            </div>
        </div>
    )
}
