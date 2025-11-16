import { readings, subscribers } from "@/lib/data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, Printer, MessageSquareText } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";


const statusMap = {
  paid: { label: 'مدفوعة', variant: 'success' },
  unpaid: { label: 'غير مدفوعة', variant: 'destructive' },
  partial: { label: 'مدفوعة جزئياً', variant: 'warning' },
} as const;

export default function InvoicesPage() {
    const invoices = readings.map(reading => {
        const subscriber = subscribers.find(s => s.id === reading.subscriberId);
        const amount = reading.consumption * 150; // Assuming 150 is the price per unit
        let status: 'paid' | 'unpaid' | 'partial' = 'unpaid';
        if (subscriber && subscriber.balance >= 0) {
            status = 'paid';
        } else if (subscriber && subscriber.balance < 0 && subscriber.balance > -amount) {
            status = 'partial';
        }

        return {
            id: `INV-${reading.id}`,
            subscriberName: reading.subscriberName,
            meterNumber: reading.meterNumber,
            date: reading.readingDate,
            amount: amount,
            status: status,
        }
    });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">الفواتير</h1>
          <p className="text-muted-foreground">
            إدارة فواتير استهلاك المياه.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline">
                <Printer className="ml-2 h-4 w-4" />
                طباعة المحدد
            </Button>
             <Button variant="outline">
                <Printer className="ml-2 h-4 w-4" />
                طباعة الكل
            </Button>
            <Button variant="outline">
                <MessageSquareText className="ml-2 h-4 w-4" />
                إرسال إشعار للكل
            </Button>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إصدار فاتورة جديدة
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>قائمة الفواتير</CardTitle>
                    <CardDescription>
                        تم العثور على {invoices.length} فاتورة.
                    </CardDescription>
                </div>
                 <Input placeholder="بحث باسم المشترك أو رقم الفاتورة..." className="max-w-sm" />
            </div>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[50px]">
                      <Checkbox />
                    </TableHead>
                    <TableHead>رقم الفاتورة</TableHead>
                    <TableHead>المشترك</TableHead>
                    <TableHead>تاريخ الإصدار</TableHead>
                    <TableHead>المبلغ (ر.ي)</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                    <TableCell>
                      <Checkbox />
                    </TableCell>
                    <TableCell className="font-medium">{invoice.id}</TableCell>
                    <TableCell>{invoice.subscriberName}</TableCell>
                    <TableCell>{invoice.date}</TableCell>
                    <TableCell>{invoice.amount.toLocaleString()}</TableCell>
                    <TableCell>
                        <Badge variant={statusMap[invoice.status].variant as any}>
                            {statusMap[invoice.status].label}
                        </Badge>
                    </TableCell>
                    <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>إجراءات</DropdownMenuLabel>
                            <DropdownMenuItem>
                                <Printer className="ml-2 h-4 w-4" />
                                طباعة
                            </DropdownMenuItem>
                             <DropdownMenuItem>
                                <MessageSquareText className="ml-2 h-4 w-4" />
                                إرسال إشعار
                            </DropdownMenuItem>
                            <DropdownMenuItem>عرض التفاصيل</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
      </Card>
      <Card className="hidden print:block">
        <CardHeader>
            <CardTitle>طباعة الفواتير</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-2 gap-4">
            {invoices.slice(0, 4).map(invoice => (
                 <div key={invoice.id} className="border p-4 rounded-lg space-y-2 text-sm break-inside-avoid">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold">فاتورة استهلاك مياه</h3>
                        <p>{`#${invoice.id}`}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4">
                        <p><span className="font-semibold">المشترك:</span> {invoice.subscriberName}</p>
                        <p><span className="font-semibold">رقم العداد:</span> {invoice.meterNumber}</p>
                        <p><span className="font-semibold">التاريخ:</span> {invoice.date}</p>
                        <p><span className="font-semibold">المبلغ:</span> {invoice.amount.toLocaleString()} ر.ي</p>
                    </div>
                     <p className="text-center text-xs pt-2">شكرًا لتعاونكم - نظام عقار لإدارة المياه</p>
                 </div>
            ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}