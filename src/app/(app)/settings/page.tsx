'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { useState } from "react";

const fieldWorkers = [
    { id: 'FW001', name: 'علي محسن', username: 'ali.mohsen' },
    { id: 'FW002', name: 'صالح أحمد', username: 'saleh.ahmed' },
];

export default function SettingsPage() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">الإعدادات</h1>
        <p className="text-muted-foreground">
          قم بإدارة إعدادات حسابك وتفضيلات النظام.
        </p>
      </div>
      <Tabs defaultValue="account" className="w-full" dir="rtl">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="account">الحساب</TabsTrigger>
          <TabsTrigger value="field_accounts">حسابات الميدان</TabsTrigger>
          <TabsTrigger value="system">النظام</TabsTrigger>
          <TabsTrigger value="gateways">بوابات الإرسال</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>تغيير كلمة المرور</CardTitle>
                <CardDescription>
                  تأكد من استخدام كلمة مرور قوية للحفاظ على أمان حسابك.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">كلمة المرور الحالية</Label>
                  <Input id="current-password" type="password" defaultValue="moh0834moh" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">كلمة المرور الجديدة</Label>
                  <Input id="new-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">تأكيد كلمة المرور الجديدة</Label>
                  <Input id="confirm-password" type="password" />
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button>حفظ كلمة المرور</Button>
              </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="field_accounts">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>حسابات العامل الميداني</CardTitle>
                    <CardDescription>إنشاء وحذف وتعديل حسابات لتطبيق الموزع.</CardDescription>
                </div>
                <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="ml-2 h-4 w-4" />
                        إضافة حساب
                    </Button>
                </DialogTrigger>
              </CardHeader>
              <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>الاسم الكامل</TableHead>
                            <TableHead>اسم المستخدم</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {fieldWorkers.map((worker) => (
                            <TableRow key={worker.id}>
                                <TableCell className="font-medium">{worker.name}</TableCell>
                                <TableCell>{worker.username}</TableCell>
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
        </TabsContent>
        <TabsContent value="system">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات النظام</CardTitle>
                <CardDescription>تخصيص شعار واسم المشروع.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="project-name">اسم المشروع</Label>
                  <Input id="project-name" defaultValue="نظام عقار لإدارة المياه" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="logo">شعار المشروع</Label>
                  <Input id="logo" type="file" />
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button>حفظ الإعدادات</Button>
              </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="gateways">
            <Card>
              <CardHeader>
                <CardTitle>بوابات الإرسال</CardTitle>
                <CardDescription>تهيئة إعدادات بوابة الرسائل (Yemen Mobile / WhatsApp API).</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="yemen-mobile-api">Yemen Mobile API Key</Label>
                  <Input id="yemen-mobile-api" placeholder="أدخل مفتاح الـ API" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsapp-api">WhatsApp API Token</Label>
                  <Input id="whatsapp-api" placeholder="أدخل توكن الـ API" />
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button>حفظ الإعدادات</Button>
              </CardFooter>
            </Card>
        </TabsContent>
      </Tabs>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>إضافة حساب عامل ميداني</DialogTitle>
                    <DialogDescription>
                        أدخل تفاصيل الحساب الجديد.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">الاسم الكامل</Label>
                        <Input id="name" placeholder="مثال: محمد عبدالله" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="username">اسم المستخدم</Label>
                        <Input id="username" placeholder="مثال: moh.abd" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">كلمة المرور</Label>
                        <Input id="password" type="password" />
                    </div>
                </div>
                <Button onClick={() => setIsDialogOpen(false)}>
                    حفظ الحساب
                </Button>
            </DialogContent>
      </Dialog>
    </div>
  );
}

    