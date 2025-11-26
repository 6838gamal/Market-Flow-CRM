import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type Task = {
  id: string;
  title: string;
  user: {
    name: string;
    avatarUrl: string;
  };
  dueDate: string;
  priority: "High" | "Medium" | "Low";
};

type OverdueTasksProps = {
  tasks: Task[];
};

export default function OverdueTasks({ tasks }: OverdueTasksProps) {
  return (
    <div className="w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead className="text-right">Due</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id}>
              <TableCell>
                <div className="font-medium">{task.title}</div>
                <div className="text-sm text-muted-foreground">
                  <Badge
                    variant="outline"
                    className={cn(
                      task.priority === "High" && "border-red-500/50 text-red-500",
                      task.priority === "Medium" && "border-yellow-500/50 text-yellow-500",
                      task.priority === "Low" && "border-green-500/50 text-green-500"
                    )}
                  >
                    {task.priority} Priority
                  </Badge>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={task.user.avatarUrl} alt={task.user.name} />
                    <AvatarFallback>
                      {task.user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm">{task.user.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-right text-sm text-muted-foreground">
                {task.dueDate}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
