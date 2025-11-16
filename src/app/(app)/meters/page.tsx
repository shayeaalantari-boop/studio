import { subscribers } from "@/lib/data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, SlidersHorizontal } from "lucide-react";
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
} as const;

export default function MetersPage() {
    // Assuming each subscriber has one meter for simplicity
    const meters = subscribers.map(s => ({
        meterNumber: s.meterNumber,
        subscriberName: s.name,
        status: s.status === 'active' || s.status === 'suspended' ? 'active' : 'inactive',
        lastReading: s.lastReading,
        lastReadingDate: s.lastReadingDate,
    }));

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">إدارة العدادات</h1>
                    <p className="text-muted-foreground">
                        عرض وتعديل عدادات المشتركين.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button>
                        <PlusCircle className="ml-2 h-4 w-4" />
                        إضافة عداد
                    </Button>
                </div>
            </div>
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>قائمة العدادات</CardTitle>
                            <CardDescription>
                                تم العثور على {meters.length} عداد.
                            </CardDescription>
                        </div>
                        <Input placeholder="بحث برقم العداد..." className="max-w-sm" />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>رقم العداد</TableHead>
                                <TableHead>اسم المشترك</TableHead>
                                <TableHead>الحالة</TableHead>
                                <TableHead>آخر قراءة</TableHead>
                                <TableHead>تاريخ آخر قراءة</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {meters.map((meter) => (
                                <TableRow key={meter.meterNumber}>
                                    <TableCell className="font-medium">{meter.meterNumber}</TableCell>
                                    <TableCell>{meter.subscriberName}</TableCell>
                                    <TableCell>
                                        <Badge variant={statusMap[meter.status].variant as any}>
                                            {statusMap[meter.status].label}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{meter.lastReading} وحدة</TableCell>
                                    <TableCell>{meter.lastReadingDate}</TableCell>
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