import { PageHeader } from "@/components/page-header";
import AcquisitionChannelsChart from "@/components/dashboard/acquisition-channels-chart";
import LeadsByStageChart from "@/components/dashboard/leads-by-stage-chart";
import TeamPerformanceChart from "@/components/dashboard/team-performance-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  acquisitionData,
  leadsByStageData,
  teamPerformanceData,
} from "@/lib/data";
import { BarChart2, PieChart, Target, Users } from "lucide-react";

export default function ReportsPage() {
  return (
    <div>
      <PageHeader title="التقارير" icon={BarChart2} />
      <div className="grid gap-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Target className="h-5 w-5" />
                العملاء حسب المرحلة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LeadsByStageChart data={leadsByStageData} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                أهم قنوات الاستحواذ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AcquisitionChannelsChart data={acquisitionData} />
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Users className="h-5 w-5" />
              أداء الفريق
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
