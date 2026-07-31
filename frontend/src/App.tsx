import { Sidebar } from "./components/Sidebar"
import { Header } from "./components/Header"
import { MetricCards } from "./components/MetricCards"

export default function App() {
  return (
    <div className="flex min-h-screen bg-slate-100 font-sans text-slate-900">
      {/* Sidebar Lateral */}
      <Sidebar />

      {/* Área Principal */}
      <div className="flex-1 flex flex-col">
        {/* Header Superior */}
        <Header />

        {/* Conteúdo do Dashboard */}
        <main className="p-8 space-y-6">
          {/* Cards de Métricas */}
          <MetricCards />
          
          {/* Espaço para Gráficos */}
          <div className="p-8 border-2 border-dashed border-slate-200 rounded-xl text-center text-slate-400">
            Próximo passo: Gráficos de Vendas 📊
          </div>
        </main>
      </div>
    </div>
  )
}