import {
  Users,
  MessageSquare,
  Hourglass,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
} from '../../components/ui';

const USER_GROWTH = [
  { month: 'Jul', users: 180 },
  { month: 'Aug', users: 245 },
  { month: 'Sep', users: 310 },
  { month: 'Oct', users: 420 },
  { month: 'Nov', users: 530 },
  { month: 'Dec', users: 684 },
];

const QUESTION_ACTIVITY = [
  { month: 'Jul', asked: 42, resolved: 35 },
  { month: 'Aug', asked: 58, resolved: 49 },
  { month: 'Sep', asked: 64, resolved: 55 },
  { month: 'Oct', asked: 81, resolved: 70 },
  { month: 'Nov', asked: 95, resolved: 84 },
  { month: 'Dec', asked: 112, resolved: 96 },
];

const RECENT_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'New Community Expert Approved',
    detail: 'Dr. Kavita Rao verified for Identity Documents.',
    time: '15 mins ago',
  },
  {
    id: 'act-2',
    title: 'Request Status Updated',
    detail: 'REQ-2026-1042 marked as Resolved.',
    time: '1 hour ago',
  },
  {
    id: 'act-3',
    title: 'New Question Flagged for Review',
    detail: 'Duplicate inquiry under Banking & Financial Assistance.',
    time: '3 hours ago',
  },
];

export function AdminDashboardPage() {
  const stats = [
    { label: 'Total Registered Users', value: '684', icon: Users, color: 'bg-navy-50 text-navy-800' },
    { label: 'Total Questions', value: '1,040', icon: MessageSquare, color: 'bg-royal-50 text-royal-600' },
    { label: 'Pending Requests', value: '48', icon: Hourglass, color: 'bg-amber-50 text-amber-600' },
    { label: 'Resolved Requests', value: '912', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Active Experts', value: '36', icon: ShieldCheck, color: 'bg-sky-50 text-sky-600' },
  ];

  const maxUsers = Math.max(...USER_GROWTH.map((u) => u.users));
  const maxQuestions = Math.max(...QUESTION_ACTIVITY.map((q) => q.asked));

  return (
    <div className="space-y-8">
      <div>
        <Badge variant="navy" className="mb-2">Administrator Overview</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
          Platform Administration
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Monitor platform growth, community activity, and service request resolutions.
        </p>
      </div>

      {/* 5 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} hoverable>
              <CardContent className="p-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-navy-900">{s.value}</p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{s.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>Total registered citizens and experts over 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-end justify-between gap-3 pt-4">
              {USER_GROWTH.map((pt) => (
                <div key={pt.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center h-36">
                    <div
                      className="w-7 sm:w-9 rounded-t-lg bg-gradient-to-t from-navy-800 to-royal-500"
                      style={{ height: `${(pt.users / maxUsers) * 100}%` }}
                      title={`${pt.users} users`}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{pt.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Question Activity</CardTitle>
            <CardDescription>Questions asked vs. resolved per month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-end justify-between gap-3 pt-4">
              {QUESTION_ACTIVITY.map((pt) => (
                <div key={pt.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center gap-1.5 h-36">
                    <div
                      className="w-4 sm:w-5 rounded-t-md bg-navy-800"
                      style={{ height: `${(pt.asked / maxQuestions) * 100}%` }}
                      title={`Asked: ${pt.asked}`}
                    />
                    <div
                      className="w-4 sm:w-5 rounded-t-md bg-emerald-500"
                      style={{ height: `${(pt.resolved / maxQuestions) * 100}%` }}
                      title={`Resolved: ${pt.resolved}`}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{pt.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Platform Activities</CardTitle>
          <CardDescription>Latest moderation, expert, and status events</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-slate-100">
          {RECENT_ACTIVITIES.map((act) => (
            <div key={act.id} className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-navy-900">{act.title}</p>
                <p className="text-xs text-slate-600">{act.detail}</p>
              </div>
              <span className="text-xs text-slate-400 shrink-0">{act.time}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
