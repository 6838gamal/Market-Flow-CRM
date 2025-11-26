"use client";

import React from "react";
import { PageHeader } from "@/components/page-header";
import { Calendar as CalendarIcon, PlusCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EventForm } from "@/components/collaboration/event-form";

export default function CalendarPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="التقويم" icon={CalendarIcon} className="mb-0" />
        <EventForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إنشاء حدث
          </Button>
        </EventForm>
      </div>
      <Card>
        <CardContent className="p-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="p-0"
            classNames={{
              root: "w-full",
              months: "w-full",
              month: "w-full",
              table: "w-full",
              head_row: "flex justify-around",
              row: "flex justify-around mt-2 w-full",
              day_selected:
                "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
              day_today: "bg-accent text-accent-foreground",
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
