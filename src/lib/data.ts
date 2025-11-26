import { PlaceHolderImages } from "./placeholder-images";

export const statsData = {
  newLeadsToday: 24,
  newLeadsChange: 15.2,
  proposalsSent: 16,
  proposalsSentChange: -5.1,
  dealsWon: 12500,
  dealsWonChange: 8.3,
  conversionRate: 68,
  conversionRateChange: 2.1,
};

export const leadsByStageData = [
  { name: "New", value: 45, fill: "hsl(var(--chart-1))" },
  { name: "Contacted", value: 32, fill: "hsl(var(--chart-2))" },
  { name: "Qualified", value: 28, fill: "hsl(var(--chart-3))" },
  { name: "Proposal", value: 18, fill: "hsl(var(--chart-4))" },
  { name: "Won", value: 12, fill: "hsl(var(--chart-5))" },
];

export const acquisitionData = [
  { name: "Social Media", value: 450, fill: "hsl(var(--chart-1))" },
  { name: "Website", value: 320, fill: "hsl(var(--chart-2))" },
  { name: "Ads", value: 280, fill: "hsl(var(--chart-3))" },
  { name: "Referrals", value: 180, fill: "hsl(var(--chart-4))" },
];

export const teamPerformanceData = [
  { name: "Ana", tasks: 24, leads: 15 },
  { name: "Leo", tasks: 18, leads: 22 },
  { name: "Mia", tasks: 32, leads: 12 },
  { name: "Zoe", tasks: 28, leads: 25 },
  { name: "Sam", tasks: 15, leads: 10 },
];

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const overdueTasksData = [
  {
    id: "TASK-8782",
    title: "Follow up with Acme Inc.",
    user: {
      name: "Ana Johnson",
      avatarUrl: findImage('avatar-1'),
    },
    dueDate: "2 days ago",
    priority: "High",
  },
  {
    id: "TASK-7878",
    title: "Send proposal to Globex Corp.",
    user: {
      name: "Leo Garcia",
      avatarUrl: findImage('avatar-2'),
    },
    dueDate: "3 days ago",
    priority: "High",
  },
  {
    id: "TASK-4589",
    title: "Schedule demo with Stark Industries",
    user: {
      name: "Mia Brown",
      avatarUrl: findImage('avatar-3'),
    },
    dueDate: "5 days ago",
    priority: "Medium",
  },
  {
    id: "TASK-3210",
    title: "Review contract with Wayne Ent.",
    user: {
      name: "Sam Wilson",
      avatarUrl: findImage('avatar-5'),
    },
    dueDate: "1 week ago",
    priority: "Low",
  },
];
