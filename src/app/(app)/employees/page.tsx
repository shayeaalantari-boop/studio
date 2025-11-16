'use client'
import { employees, withdrawals } from "@/lib/data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, FileText, ArrowDownCircle } from "lucide-react";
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
import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
import { DatePicker } from "@/components/reports/date-picker";
import { Label } from "@/components/ui/label";

type Employee = typeof employees[0];

export default function EmployeesPage() {
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    const [isStatementDialogOpen, setIsStatementDialogOpen] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">إدارة الموظفين</h1>
          <p className="text-muted-foreground">
            عرض وإدارة الموظفين وبياناتهم المالية.
          </p>
        </div>
        <div className="flex gap-2">
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة موظف
          </Button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {/* Employees Table */}
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>قائمة الموظفين</CardTitle>
                            <CardDescription>
                                تم العثور على {employees.length} موظف.
                            </CardDescription>
                        </div>
                        <Input placeholder="بحث باسم الموظف..." className="max-w-sm" />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>الاسم</TableHead>
                            <TableHead>الوظيفة</TableHead>
                            <TableHead>الراتب (ر.ي)</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {employees.map((employee) => (
                        <TableRow key={employee.id}>
                            <TableCell className="font-medium">{employee.name}</TableCell>
                            <TableCell>{employee.jobTitle}</TableCell>
                            <TableCell>{employee.salary.toLocaleString()}</TableCell>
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
                                 <DropdownMenuItem onClick={() => {
                                     setSelectedEmployee(employee);
                                     setIsStatementDialogOpen(true);
                                 }}>
                                    <FileText className="ml-2 h-4 w-4" />
                                    كشف حساب
                                </DropdownMenuItem>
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

        {/* Withdrawals Card */}
        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>السحب من الصندوق</CardTitle>
                    <CardDescription>تفاصيل المبالغ المسحوبة.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {withdrawals.map(withdrawal => (
                            <div key={withdrawal.id} className="flex items-start">
                                <div className="flex-shrink-0">
                                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                                        <ArrowDownCircle className="h-5 w-5 text-muted-foreground" />
                                    </span>
                                </div>
                                <div className="mr-3">
                                    <p className="text-sm font-medium text-foreground">{withdrawal.description}</p>
                                    <p className="text-xs text-muted-foreground">{withdrawal.date} بواسطة {withdrawal.withdrawnBy}</p>
                                </div>
                                <div className="mr-auto text-left">
                                    <p className="text-sm font-semibold">{withdrawal.amount.toLocaleString()} ر.ي</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
       <Dialog open={isStatementDialogOpen} onOpenChange={setIsStatementDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
            <DialogTitle>كشف حساب شهري</DialogTitle>
            <DialogDescription>
                تقرير مفصل بحساب الموظف: {selectedEmployee?.name}
            </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="from-date">من تاريخ</Label>
                    <DatePicker />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="to-date">إلى تاريخ</Label>
                    <DatePicker />
                </div>
            </div>
            <Button onClick={() => setIsStatementDialogOpen(false)}>
                <FileText className="ml-2 h-4 w-4" />
                توليد التقرير
            </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}