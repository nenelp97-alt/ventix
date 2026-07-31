import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  Recycle,
  ChevronDown
} from "lucide-react"

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Clientes", active: false },
  { icon: Package, label: "Insumos", active: false },
  { icon: ShoppingCart, label: "Vendas", active: false },
  { icon: BarChart3, label: "Relatórios", active: false },
  { icon: Settings, label: "Configurações", active: false },
]

export function Sidebar() {
  return (
    <aside className="w-64 bg-[#0a192f] text-white flex flex-col justify-between h-screen sticky top-0">
      <div>
        {/* Logo */}
        <div className="flex items-center gap-3 p-6 border-b border-slate-800">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Recycle className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none">EcoGestão</h1>
            <span className="text-xs text-slate-400">Recicláveis</span>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href="#"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>

      {/* Profile / Admin */}
      <div className="p-4 border-t border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Avatar Simples em Tailwind sem dependência externa */}
          <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center font-semibold text-white text-sm">
            AD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white leading-tight">Administrador</span>
            <span className="text-xs text-slate-400 truncate max-w-[120px]">admin@ecogestao.com</span>
          </div>
        </div>
        <ChevronDown className="h-4 w-4 text-slate-400 cursor-pointer" />
      </div>
    </aside>
  )
}