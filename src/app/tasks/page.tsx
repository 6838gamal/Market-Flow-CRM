"use client";

import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { CheckSquare, PlusCircle, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { TaskForm } from "@/components/tasks/task-form";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const tasks = {
  todo: [
    {
      id: "TASK-8782",
      title: "متابعة مع شركة Acme",
      priority: "عالية",
      status: 'todo',
      assignedTo: { name: "Ana Johnson", avatar: findImage('avatar-1') },
    },
    {
      id: "TASK-7878",
      title: "إرسال عرض سعر لشركة Globex",
      priority: "عالية",
      status: 'todo',
      assignedTo: { name: "Leo Garcia", avatar: findImage('avatar-2') },
    },
  ],
  inProgress: [
    {
      id: "TASK-4589",
      title: "جدولة عرض تجريبي مع Stark Industries",
      priority: "متوسطة",
      status: 'inProgress',
      assignedTo: { name: "Mia Brown", avatar: findImage('avatar-3') },
    },
  ],
  done: [
    {
      id: "TASK-3210",
      title: "مراجعة العقد مع Wayne Ent",
      priority: "منخفضة",
      status: 'done',
      assignedTo: { name: "Sam Wilson", avatar: findImage('avatar-5') },
    },
    {
      id: "TASK-9876",
      title: "تأهيل عميل جديد: Cyberdyne",
      priority: "متوسطة",
      status: 'done',
      assignedTo: { name: "Ana Johnson", avatar: findImage('avatar-1') },
    },
  ],
};

export type Task = {
  id: string;
  title: string;
  priority: "عالية" | "متوسطة" | "منخفضة";
  status: 'todo' | 'inProgress' | 'done';
  assignedTo: { name: string; avatar: string };
};

type TaskCardProps = {
  task: Task;
};

function TaskCard({ task }: TaskCardProps) {
  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
            <p className="font-medium">{task.title}</p>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">قائمة</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <TaskForm task={task}>
                  <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Edit className="ml-2 h-4 w-4" />
                    تعديل
                  </DropdownMenuItem>
                </TaskForm>
                <DropdownMenuItem className="text-destructive">
                  <Trash2 className="ml-2 h-4 w-4" />
                  حذف
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <Badge
            variant="outline"
            className={cn(
              task.priority === "عالية" && "border-red-500/50 text-red-500",
              task.priority === "متوسطة" && "border-yellow-500/50 text-yellow-500",
              task.priority === "منخفضة" && "border-green-500/50 text-green-500"
            )}
          >
            {task.priority}
          </Badge>
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={task.assignedTo.avatar} />
              <AvatarFallback>{task.assignedTo.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{task.assignedTo.name}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function TasksPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <PageHeader title="المهام" icon={CheckSquare} />
        <TaskForm>
          <Button size="sm">
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة مهمة
          </Button>
        </TaskForm>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>المهام المطلوبة</CardTitle>
          </CardHeader>
          <CardContent>
            {tasks.todo.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>قيد التنفيذ</CardTitle>
          </CardHeader>
          <CardContent>
            {tasks.inProgress.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>تم الانتهاء</CardTitle>
          </CardHeader>
          <CardContent>
            {tasks.done.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
