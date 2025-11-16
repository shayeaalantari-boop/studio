import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">الإعدادات</h1>
        <p className="text-muted-foreground">
          قم بإدارة إعدادات حسابك وتفضيلات النظام.
        </p>
      </div>
      <Tabs defaultValue="account" className="w-full">
        <TabsList>
          <TabsTrigger value="account">الحساب</TabsTrigger>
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
    </div>
  );
}
