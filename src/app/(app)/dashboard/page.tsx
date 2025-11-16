import { StatsCard } from "@/components/dashboard/stats-card";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { subscribers } from "@/lib/data";

const statusMap = {
  active: { label: 'نشط', variant: 'success' },
  inactive: { label: 'غير نشط', variant: 'secondary' },
  suspended: { label: 'موقوف', variant: 'warning' },
  disconnected: { label: 'مفصول', variant: 'destructive' },
} as const;

export default function DashboardPage() {
  const recentPayments = subscribers.filter(s => s.balance > -500).slice(0, 5);
  
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="إجمالي المشتركين" value="1,254" icon={Users} iconBgClass="bg-primary" />
        <StatsCard title="المشتركون النشطون" value="1,150" icon={TrendingUp} iconBgClass="bg-success" />
        <StatsCard title="المشتركون الموقوفون" value="104" icon={TrendingDown} iconBgClass="bg-warning" />
        <StatsCard title="إجمالي المتأخرات" value="1,250,000 ر.ي" icon={AlertTriangle} iconBgClass="bg-destructive" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>نظرة عامة على الاستهلاك والدخل</CardTitle>
            <CardDescription>عرض لآخر 6 أشهر.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart />
          </CardContent>
        </Card>

        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>آخر عمليات السداد</CardTitle>
            <CardDescription>عرض لآخر 5 عمليات سداد تمت مؤخراً.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>المشترك</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead className="text-left">المبلغ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPayments.map(sub => (
                  <TableRow key={sub.id}>
                    <TableCell>
                      <div className="font-medium">{sub.name}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {sub.meterNumber}
                      </div>
                    </TableCell>
                    <TableCell>
                       <Badge variant={statusMap[sub.status].variant as any}>
                         {statusMap[sub.status].label}
                       </Badge>
                    </TableCell>
                    <TableCell className="text-left font-medium">{-1 * sub.balance} ر.ي</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
