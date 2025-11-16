"use client"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { month: "يناير", income: 186000, consumption: 800 },
  { month: "فبراير", income: 305000, consumption: 950 },
  { month: "مارس", income: 237000, consumption: 700 },
  { month: "أبريل", income: 273000, consumption: 1100 },
  { month: "مايو", income: 209000, consumption: 850 },
  { month: "يونيو", income: 214000, consumption: 900 },
]

const chartConfig = {
  income: {
    label: "الدخل (ر.ي)",
    color: "hsl(var(--primary))",
  },
  consumption: {
    label: "الاستهلاك (وحدة)",
    color: "hsl(var(--accent))",
  },
}

export function OverviewChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data} dir="rtl">
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                    cursor={{fill: 'hsl(var(--muted))'}}
                    content={<ChartTooltipContent
                    formatter={(value, name) => {
                        const config = chartConfig[name as keyof typeof chartConfig];
                        return (
                            <div className="flex flex-col">
                                <span className="font-medium text-foreground">{config.label}</span>
                                <span>
                                    {value.toLocaleString()}
                                </span>
                            </div>
                        )
                    }}
                 />}
                />
                <Legend />
                <Bar dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="consumption" fill="var(--color-consumption)" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    </ChartContainer>
  )
}
