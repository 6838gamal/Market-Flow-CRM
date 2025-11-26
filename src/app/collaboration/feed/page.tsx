"use client";

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Newspaper, ThumbsUp, MessageSquare, Share2 } from "lucide-react";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const feedItems = [
  {
    author: "Ana Johnson",
    avatar: findImage('avatar-1'),
    timestamp: "منذ 3 ساعات",
    content: "يا له من إنجاز رائع للفريق هذا الأسبوع! لقد تجاوزنا هدف المبيعات للربع الثالث. تهانينا للجميع!",
    likes: 15,
    comments: 4,
  },
  {
    author: "Leo Garcia",
    avatar: findImage('avatar-2'),
    timestamp: "منذ يوم واحد",
    content: "متحمس لإطلاق حملتنا التسويقية الجديدة الأسبوع المقبل. ترقبوا التحديثات!",
    likes: 22,
    comments: 8,
  },
];

export default function FeedPage() {
  return (
    <div>
      <PageHeader title="موجز" icon={Newspaper} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>إنشاء منشور</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={findImage('avatar-user-menu')} />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="w-full">
                  <Input placeholder="ما الذي يدور في ذهنك؟" className="w-full" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>نشر</Button>
            </CardFooter>
          </Card>

          {feedItems.map((item, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={item.avatar} alt={item.author} />
                    <AvatarFallback>{item.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{item.author}</p>
                    <p className="text-sm text-muted-foreground">{item.timestamp}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p>{item.content}</p>
              </CardContent>
              <CardFooter className="flex justify-between border-t pt-4">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <ThumbsUp className="h-4 w-4" /> {item.likes}
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" /> {item.comments}
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <Share2 className="h-4 w-4" /> مشاركة
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="md:col-span-1 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>أعياد الميلاد القادمة</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">لا توجد أعياد ميلاد قادمة هذا الأسبوع.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
