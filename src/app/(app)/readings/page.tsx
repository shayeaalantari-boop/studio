import { ReadingForm } from "@/components/readings/reading-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { readings as recentReadings } from "@/lib/data";
import { AlertCircle, FileUp, Download, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ReadingsPage() {
  return (
    <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
            <h1 className="text-2xl font-bold tracking-tight">القراءات</h1>
            <p className="text-muted-foreground">
                إدخال وتحليل قراءات العدادات.
            </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline">
                    <Download className="ml-2 h-4 w-4" />
                    استيراد من تطبيق الموزع
                </Button>
                <Button variant="outline">
                    <FileUp className="ml-2 h-4 w-4" />
                    استيراد من ملف Excel
                </Button>
            </div>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
            <Card>
            <CardHeader>
                <CardTitle>إدخال قراءة جديدة</CardTitle>
                <CardDescription>
                أدخل القراءة الجديدة للعداد. سيقوم النظام بالتحقق من وجود أي شذوذ.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ReadingForm />
            </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
            <CardHeader>
                <CardTitle>إدخال سريع للقراءات</CardTitle>
                 <CardDescription>
                    أدخل القراءات الجديدة للمشتركين مباشرة في الجدول.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>المشترك</TableHead>
                    <TableHead>القراءة السابقة</TableHead>
                    <TableHead>القراءة الجديدة</TableHead>
                    <TableHead>الاستهلاك</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>تعديل</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {recentReadings.map((reading) => (
                    <TableRow key={reading.id}>
                        <TableCell>
                        <div className="font-medium">{reading.subscriberName}</div>
                        <div className="text-sm text-muted-foreground">{reading.meterNumber}</div>
                        </TableCell>
                        <TableCell>{reading.readingValue - reading.consumption} وحدة</TableCell>
                        <TableCell>
                            <Input type="number" defaultValue={reading.readingValue} className="w-24" />
                        </TableCell>
                        <TableCell>{reading.consumption} وحدة</TableCell>
                        <TableCell>
                        {reading.anomalous ? (
                            <Badge variant="destructive" className="flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            <span>قراءة شاذة</span>
                            </Badge>
                        ) : (
                            <Badge variant="success">عادي</Badge>
                        )}
                        </TableCell>
                         <TableCell>
                            <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                            </Button>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
                 <div className="flex justify-end mt-4">
                    <Button>حفظ كل القراءات</Button>
                </div>
            </CardContent>
            </Card>
        </div>
        </div>
    </div>
  );
}