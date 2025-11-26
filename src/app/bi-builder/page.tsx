import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, BarChart, LineChart } from "lucide-react";
import LeadsByStageChart from "@/components/dashboard/leads-by-stage-chart";
import TeamPerformanceChart from "@/components/dashboard/team-performance-chart";
import { leadsByStageData, teamPerformanceData } from "@/lib/data";

export default function BIBuilderPage() {
  return (
    <div>
      <PageHeader title="منشئ BI" icon={PieChart} />
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              توزيع العملاء المحتملين حسب المصدر
            </CardTitle>
          </CardHeader>
          <CardContent>
            <LeadsByStageChart data={leadsByStageData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5" />
              أداء المبيعات الشهري
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TeamPerformanceChart data={teamPerformanceData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
