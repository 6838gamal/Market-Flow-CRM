import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="الإعدادات" icon={Settings} />
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">الملف الشخصي</TabsTrigger>
          <TabsTrigger value="team">الفريق</TabsTrigger>
          <TabsTrigger value="notifications">الإشعارات</TabsTrigger>
          <TabsTrigger value="advanced">إعدادات متقدمة</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>الملف الشخصي</CardTitle>
              <CardDescription>
                قم بتحديث معلومات ملفك الشخصي هنا.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">الاسم</Label>
                <Input id="name" defaultValue="John Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input id="email" type="email" defaultValue="john.doe@example.com" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="language">اللغة</Label>
                <Select defaultValue="ar">
                  <SelectTrigger id="language">
                    <SelectValue placeholder="اختر اللغة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ar">العربية</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button>حفظ التغييرات</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="team">
           <Card>
            <CardHeader>
              <CardTitle>إدارة الفريق</CardTitle>
              <CardDescription>
                إدارة أعضاء الفريق والأدوار.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>سيتم تنفيذ إدارة الفريق هنا.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="notifications">
           <Card>
            <CardHeader>
              <CardTitle>الإشعارات</CardTitle>
              <CardDescription>
                إدارة تفضيلات الإشعارات الخاصة بك.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <Label htmlFor="new-lead" className="flex flex-col space-y-1">
                  <span>عميل محتمل جديد</span>
                  <span className="font-normal leading-snug text-muted-foreground">
                    إرسال إشعار عند إضافة عميل محتمل جديد.
                  </span>
                </Label>
                <Switch id="new-lead" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="task-assigned" className="flex flex-col space-y-1">
                  <span>مهمة جديدة</span>
                   <span className="font-normal leading-snug text-muted-foreground">
                    إرسال إشعار عند تعيين مهمة لك.
                  </span>
                </Label>
                <Switch id="task-assigned" defaultChecked />
              </div>
            </CardContent>
             <CardFooter>
              <Button>حفظ التفضيلات</Button>
            </CardFooter>
          </Card>
        </TabsContent>
         <TabsContent value="advanced">
           <Card>
            <CardHeader>
              <CardTitle>إعدادات متقدمة</CardTitle>
              <CardDescription>
                إدارة الإعدادات المتقدمة للتطبيق.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>سيتم تنفيذ الإعدادات المتقدمة هنا.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
