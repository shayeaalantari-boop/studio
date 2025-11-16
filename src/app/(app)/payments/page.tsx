'use client';
import { subscribers } from "@/lib/data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, Receipt, MessageSquareText } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from "@/components/ui/label";

export default function PaymentsPage() {
    const payments = subscribers
        .filter(sub => sub.balance > -1000) // Mocking some recent payments
        .map(sub => ({
            id: `PAY-${sub.id}-${Math.floor(Math.random() * 1000)}`,
            receiptNumber: `RCPT-${String(Math.floor(Math.random() * 9000) + 1000)}`,
            subscriberName: sub.name,
            meterNumber: sub.meterNumber,
            amount: -1 * sub.balance,
            date: new Date(new Date(sub.lastReadingDate).getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Mock payment date
            method: 'كاش'
        }));

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">السداد</h1>
          <p className="text-muted-foreground">
            إدارة عمليات سداد الفواتير.
          </p>
        </div>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
             <Card>
                <CardHeader>
                    <CardTitle>إضافة دفعة سداد</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Label>المشترك</Label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="اختر مشتركًا" />
                            </SelectTrigger>
                            <SelectContent>
                            {subscribers.map((subscriber) => (
                                <SelectItem key={subscriber.id} value={subscriber.id}>
                                {subscriber.name} ({subscriber.meterNumber})
                                </SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                         <Label htmlFor="amount">المبلغ</Label>
                        <Input id="amount" type="number" placeholder="أدخل المبلغ المدفوع" />
                    </div>
                     <div className="flex gap-2">
                        <Button className="flex-1">
                            <Receipt className="ml-2 h-4 w-4" />
                            حفظ
                        </Button>
                        <Button className="flex-1" variant="outline">
                            <MessageSquareText className="ml-2 h-4 w-4" />
                            حفظ وإرسال إشعار
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
             <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>عمليات السداد الأخيرة</CardTitle>
                            <CardDescription>
                                تم العثور على {payments.length} عملية سداد.
                            </CardDescription>
                        </div>
                        <Input placeholder="بحث باسم المشترك..." className="max-w-sm" />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>رقم السند</TableHead>
                            <TableHead>المشترك</TableHead>
                            <TableHead>تاريخ السداد</TableHead>
                            <TableHead>المبلغ (ر.ي)</TableHead>
                            <TableHead>طريقة الدفع</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {payments.map((payment) => (
                        <TableRow key={payment.id}>
                            <TableCell className="font-medium">{payment.receiptNumber}</TableCell>
                            <TableCell>{payment.subscriberName}</TableCell>
                            <TableCell>{payment.date}</TableCell>
                            <TableCell>{payment.amount.toLocaleString()}</TableCell>
                            <TableCell>{payment.method}</TableCell>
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
                                        <Receipt className="ml-2 h-4 w-4" />
                                        طباعة الإيصال
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <MessageSquareText className="ml-2 h-4 w-4" />
                                        إرسال إشعار السداد
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}