import { DollarSign, Scale, ShoppingBag, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent } from "./ui/card"

const metrics = [
  {
    title: "Receita do Mês",
    value: "R$ 145.800,00",
    change: "+12.5%",
    isPositive: true,
    icon: DollarSign,
    iconBg: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "KG Vendidos",
    value: "48.500 kg",
    change: "+8.2%",
    isPositive: true,
    icon: Scale,
    iconBg: "bg-blue-100 text-blue-600",
  },
  {
    title: "Vendas Realizadas",
    value: "124",
    change: "+5.1%",
    isPositive: true,
    icon: ShoppingBag,
    iconBg: "bg-violet-100 text-violet-600",
  },
  {
    title: "Ticket Médio",
    value: "R$ 1.175,80",
    change: "-2.3%",
    isPositive: false,
    icon: TrendingUp,
    iconBg: "bg-amber-100 text-amber-600",
  },
]

export function MetricCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <Card key={metric.title} className="border-slate-200 shadow-sm bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">{metric.title}</span>
                <div className={`p-2.5 rounded-xl ${metric.iconBg}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="text-2xl font-bold text-slate-800">{metric.value}</h3>
                <span
                  className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${
                    metric.isPositive
                      ? "text-emerald-700 bg-emerald-50"
                      : "text-rose-700 bg-rose-50"
                  }`}
                >
                  {metric.isPositive ? (
                    <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5 mr-0.5" />
                  )}
                  {metric.change}
                </span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}