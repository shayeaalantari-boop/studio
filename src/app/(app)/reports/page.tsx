'use client'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePicker } from "@/components/reports/date-picker";
import { Printer, FileDown } from "lucide-react";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { RecentSubscribersCard } from "@/components/reports/recent-subscribers-card";
import { ArrearsSummaryCard } from "@/components/reports/arrears-summary-card";

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">التقارير</h1>
                <p className="text-muted-foreground">
                    قم بتوليد وتحليل تقارير النظام المختلفة.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>توليد تقرير مخصص</CardTitle>
                    <CardDescription>اختر نوع التقرير والفترة الزمنية المطلوبة.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="report-type">نوع التقرير</Label>
                            <Select>
                                <SelectTrigger id="report-type">
                                    <SelectValue placeholder="اختر نوع التقرير" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="consumption">تقرير الاستهلاك</SelectItem>
                                    <SelectItem value="financial">تقرير مالي</SelectItem>
                                    <SelectItem value="subscribers">تقرير المشتركين</SelectItem>
                                    <SelectItem value="arrears">تقرير المتأخرات</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="from-date">من تاريخ</Label>
                            <DatePicker />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="to-date">إلى تاريخ</Label>
                            <DatePicker />
                        </div>
                        <div className="flex items-end gap-2">
                           <Button className="w-full">
                                <FileDown className="ml-2 h-4 w-4" />
                                توليد
                            </Button>
                             <Button variant="outline" className="w-full">
                                <Printer className="ml-2 h-4 w-4" />
                                طباعة
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>نظرة عامة على الاستهلاك والدخل</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <OverviewChart />
                    </CardContent>
                </Card>
                <div className="col-span-4 lg:col-span-3 space-y-4">
                    <ArrearsSummaryCard />
                    <RecentSubscribersCard />
                </div>
            </div>
        </div>
    );
}