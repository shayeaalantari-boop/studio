import { subscribers } from "@/lib/data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, FileUp, FileDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const statusMap = {
  active: { label: 'نشط', variant: 'success' },
  inactive: { label: 'غير نشط', variant: 'secondary' },
  suspended: { label: 'موقوف', variant: 'warning' },
  disconnected: { label: 'مفصول', variant: 'destructive' },
} as const;

export default function SubscribersPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">المشتركون</h1>
          <p className="text-muted-foreground">
            إدارة المشتركين في النظام.
          </p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline">
                <FileUp className="ml-2 h-4 w-4" />
                استيراد
            </Button>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة مشترك
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>قائمة المشتركين</CardTitle>
                    <CardDescription>
                        تم العثور على {subscribers.length} مشترك.
                    </CardDescription>
                </div>
                 <Input placeholder="بحث بالاسم أو رقم العداد..." className="max-w-sm" />
            </div>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>رقم المشترك</TableHead>
                <TableHead>الاسم</TableHead>
                <TableHead>رقم العداد</TableHead>
                <TableHead>رقم الهاتف</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead className="hidden md:table-cell">الرصيد (ر.ي)</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {subscribers.map((subscriber) => (
                <TableRow key={subscriber.id}>
                    <TableCell className="font-medium">{subscriber.id}</TableCell>
                    <TableCell>{subscriber.name}</TableCell>
                    <TableCell>{subscriber.meterNumber}</TableCell>
                    <TableCell>{subscriber.phoneNumber}</TableCell>
                    <TableCell>
                    <Badge variant={statusMap[subscriber.status].variant as any}>
                        {statusMap[subscriber.status].label}
                    </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{subscriber.balance.toLocaleString()}</TableCell>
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
                        <DropdownMenuItem>تعديل</DropdownMenuItem>
                        <DropdownMenuItem>عرض التفاصيل</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">حذف</DropdownMenuItem>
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
  );
}