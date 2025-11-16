import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import { subscribers } from "@/lib/data";

export function ArrearsSummaryCard() {
    const totalArrears = subscribers.reduce((acc, sub) => sub.balance < 0 ? acc + sub.balance : acc, 0);
    const subscribersInArrears = subscribers.filter(sub => sub.balance < 0).length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">ملخص المتأخرات</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{Math.abs(totalArrears).toLocaleString()} ر.ي</div>
        <p className="text-xs text-muted-foreground">
          لدى {subscribersInArrears} مشترك من إجمالي {subscribers.length} مشترك.
        </p>
      </CardContent>
    </Card>
  )
}