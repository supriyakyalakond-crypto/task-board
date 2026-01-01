import { useAuth } from '../contexts/AuthContext'
import { LogOut, Trello } from 'lucide-react'

export const Layout = ({ children }: { children: React.ReactNode }) => {
    const { user, signOut } = useAuth()

    return (
        <div className="min-h-screen bg-background text-text flex flex-col">
            <header className="h-16 border-b border-white/5 bg-surface/50 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <Trello className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">TaskBoard</span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="text-sm text-secondary hidden sm:block">
                        {user?.email}
                    </div>
                    <button
                        onClick={signOut}
                        className="p-2 hover:bg-white/5 rounded-full text-secondary hover:text-red-400 transition-colors"
                        title="Sign Out"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </header>

            <main className="flex-1 overflow-hidden p-6">
                {children}
            </main>
        </div>
    )
}
