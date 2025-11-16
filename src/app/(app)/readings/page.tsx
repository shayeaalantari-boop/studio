import { ReadingForm } from "@/components/readings/reading-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { readings as recentReadings } from "@/lib/data";
import { AlertCircle } from "lucide-react";

export default function ReadingsPage() {
  return (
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
            <CardTitle>القراءات الأخيرة</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>المشترك</TableHead>
                  <TableHead>القراءة الحالية</TableHead>
                  <TableHead>الاستهلاك</TableHead>
                  <TableHead>الحالة</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentReadings.map((reading) => (
                  <TableRow key={reading.id}>
                    <TableCell>
                      <div className="font-medium">{reading.subscriberName}</div>
                      <div className="text-sm text-muted-foreground">{reading.meterNumber}</div>
                    </TableCell>
                    <TableCell>{reading.readingValue} وحدة</TableCell>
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
