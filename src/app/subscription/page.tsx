import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, CreditCard, Star } from "lucide-react";

const plans = [
  {
    name: "أساسي",
    price: "$29",
    features: ["5 مستخدمين", "CRM أساسي", "1000 جهة اتصال"],
    isCurrent: false,
  },
  {
    name: "احترافي",
    price: "$79",
    features: ["25 مستخدمًا", "CRM متقدم", "أتمتة التسويق", "تحليلات وتقارير"],
    isCurrent: true,
    isPopular: true,
  },
  {
    name: "مؤسسات",
    price: "مخصص",
    features: ["مستخدمون غير محدودين", "مدير حساب مخصص", "دعم متميز"],
    isCurrent: false,
  },
];

export default function SubscriptionPage() {
  return (
    <div>
      <PageHeader title="الاشتراك" icon={CreditCard} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <Card key={index} className={`flex flex-col ${plan.isCurrent ? 'border-primary ring-2 ring-primary' : ''}`}>
            {plan.isPopular && (
              <div className="py-1 px-4 bg-primary text-primary-foreground text-sm font-semibold rounded-t-lg text-center flex items-center justify-center gap-2">
                <Star className="h-4 w-4 fill-current" /> الأكثر شيوعًا
              </div>
            )}
            <CardHeader className="items-center text-center">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription className="text-4xl font-bold">{plan.price}</CardDescription>
              <p className="text-muted-foreground">{plan.price.startsWith('$') ? 'لكل مستخدم/شهر' : 'اتصل بنا للحصول على عرض'}</p>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" disabled={plan.isCurrent}>
                {plan.isCurrent ? "الخطة الحالية" : "الترقية"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
