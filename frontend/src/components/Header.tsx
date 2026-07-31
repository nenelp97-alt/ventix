import { Menu, Bell, Calendar } from "lucide-react"

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button className="text-slate-500 hover:text-slate-700 p-1">
          <Menu className="h-5 w-5" />
        </button>
        <h2 className="text-lg font-semibold text-slate-800">Dashboard</h2>
      </div>

      <div className="flex items-center gap-4">
        {/* Notificações com Badge */}
        <button className="relative p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-4 w-4 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </button>

        {/* Seletor de Data */}
        <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-600 bg-slate-50">
          <Calendar className="h-4 w-4 text-slate-400" />
          <span>01/05/2025 - 31/05/2025</span>
        </div>
      </div>
    </header>
  )
}