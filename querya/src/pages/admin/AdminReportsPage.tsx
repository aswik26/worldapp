import { useEffect, useState } from 'react';
import {
  Download,
  BarChart3,
  Clock,
  CheckCircle2,
  Users,
  MessageSquare,
  ShieldCheck,
  FileText,
  Loader2,
} from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Input,
} from '../../components/ui';
import { fetchAnalytics, type AnalyticsSummary } from '../../services/analyticsService';

const AUDIT_LOGS = [
  { id: 'log-1', actor: 'Admin User', action: 'Updated request REQ-2026-1042 status to Resolved', time: '2026-12-31 11:20' },
  { id: 'log-2', actor: 'Admin User', action: 'Approved Community Expert role for Dr. Kavita Rao', time: '2026-12-31 09:45' },
  { id: 'log-3', actor: 'Admin User', action: 'Removed reported spam question q9', time: '2026-12-30 16:10' },
];

export function AdminReportsPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    fetchAnalytics(startDate, endDate).then((res) => {
      if (mounted) {
        setData(res);
        setIsLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [startDate, endDate]);

  const exportCsv = () => {
    if (!data) return;
    const rows = [
      ['Metric', 'Value'],
      ['Total Questions Submitted', String(data.totalQuestions)],
      ['Resolution Rate (%)', String(data.resolutionRate)],
      ['Average Response Time (hrs)', String(data.avgResponseHours)],
      ['Community Participation (%)', String(data.communityParticipation)],
      ['', ''],
      ['Category', 'Questions'],
      ...data.byCategory.map((c) => [c.category, String(c.count)]),
      ['', ''],
      ['Status', 'Count'],
      ...data.byStatus.map((s) => [s.status, String(s.count)]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `querya-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading || !data) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-royal-600" />
      </div>
    );
  }

  const maxCat = Math.max(...data.byCategory.map((c) => c.count), 1);
  const maxReg = Math.max(...data.monthlyRegistrations.map((m) => m.count), 1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="navy" className="mb-2">Analytics &amp; Reports</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Reports &amp; Analytics</h1>
          <p className="text-sm text-slate-600 mt-1">
            Platform performance metrics, category breakdowns, and CSV export.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          leftIcon={<Download className="w-4 h-4" />}
          onClick={exportCsv}
        >
          Export CSV
        </Button>
      </div>

      {/* Date Filters */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row items-end gap-4">
          <Input
            label="Start Date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <Input
            label="End Date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          {(startDate || endDate) && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setStartDate('');
                setEndDate('');
              }}
            >
              Clear
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-800 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-navy-900">{data.totalQuestions}</p>
              <p className="text-xs text-slate-500">Total Questions Submitted</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-navy-900">{data.resolutionRate}%</p>
              <p className="text-xs text-slate-500">Resolution Rate</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-royal-50 text-royal-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-navy-900">{data.avgResponseHours}h</p>
              <p className="text-xs text-slate-500">Avg. Response Time</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-navy-900">{data.communityParticipation}%</p>
              <p className="text-xs text-slate-500">Community Participation</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-royal-600" />
              Questions by Category
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.byCategory.map((c) => (
              <div key={c.category} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-navy-900">{c.category}</span>
                  <span className="text-slate-500">{c.count}</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-royal-600 rounded-full"
                    style={{ width: `${(c.count / maxCat) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly User Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-44 flex items-end justify-between gap-3 pt-4">
              {data.monthlyRegistrations.map((m) => (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center h-32">
                    <div
                      className="w-7 rounded-t-md bg-navy-800"
                      style={{ height: `${(m.count / maxReg) * 100}%` }}
                      title={`${m.count} registrations`}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{m.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Audit Log */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-royal-600" />
            Administrator Audit Log
          </CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-slate-100">
          {AUDIT_LOGS.map((log) => (
            <div key={log.id} className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-navy-900">{log.action}</p>
                  <p className="text-xs text-slate-500">By {log.actor}</p>
                </div>
              </div>
              <span className="text-xs text-slate-400 shrink-0">{log.time}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
