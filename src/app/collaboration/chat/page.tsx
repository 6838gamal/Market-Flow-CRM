"use client";

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { MessageSquare, Paperclip, Send } from "lucide-react";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const channels = [
  { id: 1, name: "عام", unread: 2 },
  { id: 2, name: "التسويق", unread: 0 },
  { id: 3, name: "المبيعات", unread: 5 },
  { id: 4, name: "عشوائي", unread: 0 },
];

const directMessages = [
  { id: 1, name: "Ana Johnson", avatar: findImage('avatar-1'), online: true },
  { id: 2, name: "Leo Garcia", avatar: findImage('avatar-2'), online: false },
  { id: 3, name: "Mia Brown", avatar: findImage('avatar-3'), online: true },
];

const messages = [
  {
    id: 1,
    author: "Ana Johnson",
    avatar: findImage('avatar-1'),
    text: "مرحباً يا فريق، فقط تذكير باجتماعنا غداً في الساعة 10 صباحًا.",
    timestamp: "10:30 صباحًا",
    isMe: false,
  },
  {
    id: 2,
    author: "أنت",
    avatar: findImage('avatar-user-menu'),
    text: "شكرًا على التذكير، آنا!",
    timestamp: "10:31 صباحًا",
    isMe: true,
  },
  {
    id: 3,
    author: "Leo Garcia",
    avatar: findImage('avatar-2'),
    text: "سأكون هناك. هل هناك جدول أعمال؟",
    timestamp: "10:32 صباحًا",
    isMe: false,
  },
];

export default function ChatPage() {
  return (
    <div className="h-[calc(100vh-8rem)]">
      <PageHeader title="برنامج المراسلة الفورية" icon={MessageSquare} />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-full">
        {/* Sidebar */}
        <div className="md:col-span-1 bg-card border rounded-lg p-4 flex flex-col gap-6">
          <div>
            <h3 className="font-semibold mb-2">القنوات</h3>
            <ul>
              {channels.map((channel) => (
                <li key={channel.id} className="flex justify-between items-center p-2 rounded-md hover:bg-muted cursor-pointer">
                  <span># {channel.name}</span>
                  {channel.unread > 0 && <span className="bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">{channel.unread}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">الرسائل المباشرة</h3>
            <ul>
              {directMessages.map((dm) => (
                <li key={dm.id} className="flex items-center gap-2 p-2 rounded-md hover:bg-muted cursor-pointer">
                  <Avatar className="h-8 w-8 relative">
                    <AvatarImage src={dm.avatar} alt={dm.name} />
                    <AvatarFallback>{dm.name.charAt(0)}</AvatarFallback>
                    {dm.online && <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-background" />}
                  </Avatar>
                  <span>{dm.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Chat Area */}
        <div className="md:col-span-3 bg-card border rounded-lg flex flex-col h-full">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-lg"># عام</h2>
          </div>
          <ScrollArea className="flex-grow p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={cn("flex items-end gap-2", msg.isMe && "justify-end")}>
                  {!msg.isMe && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={msg.avatar} alt={msg.author} />
                      <AvatarFallback>{msg.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className={cn("rounded-lg p-3 max-w-xs lg:max-w-md", msg.isMe ? "bg-primary text-primary-foreground" : "bg-muted")}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={cn("text-xs mt-1", msg.isMe ? "text-primary-foreground/70" : "text-muted-foreground")}>{msg.timestamp}</p>
                  </div>
                  {msg.isMe && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={msg.avatar} alt={msg.author} />
                      <AvatarFallback>{msg.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="p-4 border-t flex items-center gap-2">
            <Button variant="ghost" size="icon"><Paperclip /></Button>
            <Input placeholder="اكتب رسالتك..." className="flex-grow" />
            <Button><Send /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}
