import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Megaphone, Mail, Send, Facebook, Twitter } from "lucide-react";
import Link from "next/link";

const marketingChannels = [
    {
        title: "حملات البريد الإلكتروني",
        description: "أنشئ وأرسل حملات بريد إلكتروني مستهدفة.",
        icon: Mail,
        href: "/campaigns",
        cta: "إنشاء حملة",
    },
    {
        title: "منشورات وسائل التواصل الاجتماعي",
        description: "جدولة وإدارة منشوراتك على وسائل التواصل الاجتماعي.",
        icon: Send,
        href: "/collaboration/feed",
        cta: "جدولة منشور",
    },
    {
        title: "إعلانات فيسبوك",
        description: "أنشئ وأدر حملات إعلانية على فيسبوك.",
        icon: Facebook,
        href: "/campaigns",
        cta: "إنشاء إعلان",
    },
    {
        title: "إعلانات تويتر",
        description: "أطلق حملاتك الإعلانية على منصة تويتر.",
        icon: Twitter,
        href: "/campaigns",
        cta: "إنشاء إعلان",
    }
]

export default function MarketingPage() {
  return (
    <div>
      <PageHeader title="التسويق" icon={Megaphone} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {marketingChannels.map((channel) => (
            <Card key={channel.title}>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <channel.icon className="w-8 h-8 text-primary"/>
                        <CardTitle>{channel.title}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <CardDescription>{channel.description}</CardDescription>
                </CardContent>
                <CardContent>
                    <Link href={channel.href} passHref>
                        <Button className="w-full">{channel.cta}</Button>
                    </Link>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
