import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function InvoicesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>إدارة الفواتير</CardTitle>
                <CardDescription>سيتم عرض واجهة إدارة الفواتير هنا.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64 border-2 border-dashed rounded-lg">
                    <FileText className="w-16 h-16 mb-4" />
                    <h3 className="text-lg font-semibold">قيد الإنشاء</h3>
                    <p>هذه الميزة قيد التطوير حاليًا.</p>
                </div>
            </CardContent>
        </Card>
    );
}
