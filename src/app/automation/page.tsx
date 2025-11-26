"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Cog, PlusCircle } from "lucide-react";
import { AutomationRuleForm } from "@/components/automation/rule-form";

const automationRules = [
  {
    title: "تعيين عميل محتمل جديد تلقائيًا",
    description: "عندما يتم إنشاء عميل محتمل جديد، قم بتعيينه إلى مندوب مبيعات متاح.",
    isActive: true,
  },
  {
    title: "إرسال بريد إلكتروني للمتابعة",
    description: "بعد 3 أيام من عدم النشاط على عميل محتمل، أرسل بريدًا إلكترونيًا للمتابعة.",
    isActive: true,
  },
  {
    title: "إنشاء مهمة عند فوز صفقة",
    description: "عندما يتم وضع علامة 'فوز' على صفقة، أنشئ مهمة للفريق المسؤول عن بدء العمل.",
    isActive: false,
  },
];

export default function AutomationPage() {
  return (
    <div>
      <PageHeader title="أتمتة" icon={Cog} />
      <div className="flex justify-end mb-4">
        <AutomationRuleForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إنشاء قاعدة جديدة
          </Button>
        </AutomationRuleForm>
      </div>
      <div className="space-y-4">
        {automationRules.map((rule, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{rule.title}</CardTitle>
              <CardDescription>{rule.description}</CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {rule.isActive ? "نشط" : "غير نشط"}
              </span>
              <Switch checked={rule.isActive} />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
