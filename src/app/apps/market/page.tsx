import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBasket, Star, Download } from "lucide-react";

const apps = [
  {
    name: "تكامل Slack",
    description: "احصل على إشعارات مباشرة في قنوات Slack الخاصة بك.",
    rating: 4.5,
    installs: "10k+",
  },
  {
    name: "Mailchimp Sync",
    description: "مزامنة جهات الاتصال الخاصة بك مع قوائم Mailchimp.",
    rating: 4.8,
    installs: "25k+",
  },
  {
    name: "تقويم Google",
    description: "مزامنة الأحداث والمهام مع تقويم Google الخاص بك.",
    rating: 4.9,
    installs: "50k+",
  },
];

export default function MarketPage() {
  return (
    <div>
      <PageHeader title="Market" icon={ShoppingBasket} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <CardTitle>{app.name}</CardTitle>
              <CardDescription>{app.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <span>{app.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="h-4 w-4" />
                  <span>{app.installs}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">تثبيت</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
