"use client";

import { PageHeader } from "@/components/page-header";
import { Book, Calendar as CalendarIcon, Clock } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import React from "react";
import { Button } from "@/components/ui/button";

const appointments = [
  {
    time: "09:00 AM",
    title: "اجتماع الفريق الصباحي",
    duration: "30 دقيقة",
    attendees: ["أحمد", "فاطمة"],
  },
  {
    time: "11:00 AM",
    title: "عرض تجريبي مع العميل (Stark Industries)",
    duration: "1 ساعة",
    attendees: ["أنت", "توني ستارك"],
  },
  {
    time: "02:00 PM",
    title: "مكالمة متابعة مع Globex Corp",
    duration: "30 دقيقة",
    attendees: ["أنت", "جين سميث"],
  },
];

export default function BookingPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <div>
      <PageHeader title="الحجز" icon={Book} />
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <Card>
            <CardContent className="p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="p-0"
                classNames={{
                  day_selected:
                    "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                  day_today: "bg-accent text-accent-foreground",
                }}
              />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>المواعيد ليوم {date ? date.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : ''}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((apt, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex flex-col items-center">
                      <div className="font-bold">{apt.time.split(' ')[0]}</div>
                      <div className="text-xs text-muted-foreground">{apt.time.split(' ')[1]}</div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold">{apt.title}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Clock className="h-4 w-4" /> {apt.duration}
                      </p>
                      <div className="mt-2 flex gap-2">
                        {apt.attendees.map(name => <Badge key={name} variant="secondary">{name}</Badge>)}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">التفاصيل</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
