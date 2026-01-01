import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import type { Database } from '../../database.types'
import { useAuth } from '../contexts/AuthContext'

export type Task = Database['public']['Tables']['tasks']['Row']
export type TaskStatus = 'todo' | 'in-progress' | 'done'

export const useTasks = () => {
    const { user } = useAuth()
    const [tasks, setTasks] = useState<Task[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchTasks = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('tasks')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setTasks(data || [])
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const addTask = async (title: string, description: string, status: TaskStatus, dueDate: string | null) => {
        if (!user) return

        try {
            const { data, error } = await supabase
                .from('tasks')
                .insert([
                    {
                        title,
                        description,
                        status,
                        due_date: dueDate,
                        user_id: user.id
                    }
                ])
                .select()
                .single()

            if (error) throw error
            setTasks([data, ...tasks])
            return data
        } catch (err: any) {
            setError(err.message)
            throw err
        }
    }

    const updateTaskStatus = async (taskId: string, newStatus: TaskStatus) => {
        // Optimistic update
        setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t))

        try {
            const { error } = await supabase
                .from('tasks')
                .update({ status: newStatus })
                .eq('id', taskId)

            if (error) {
                // Revert on error
                await fetchTasks()
                throw error
            }
        } catch (err: any) {
            setError(err.message)
        }
    }

    const updateTask = async (taskId: string, updates: Partial<Task>) => {
        try {
            const { data, error } = await supabase
                .from('tasks')
                .update(updates)
                .eq('id', taskId)
                .select()
                .single()

            if (error) throw error
            setTasks(tasks.map(t => t.id === taskId ? data : t))
        } catch (err: any) {
            setError(err.message)
            throw err
        }
    }

    const deleteTask = async (taskId: string) => {
        try {
            const { error } = await supabase
                .from('tasks')
                .delete()
                .eq('id', taskId)

            if (error) throw error
            setTasks(tasks.filter(t => t.id !== taskId))
        } catch (err: any) {
            setError(err.message)
            throw err
        }
    }

    useEffect(() => {
        if (user) {
            fetchTasks()
        }
    }, [user])

    return {
        tasks,
        loading,
        error,
        addTask,
        updateTaskStatus,
        updateTask,
        deleteTask,
        refreshTasks: fetchTasks
    }
}
