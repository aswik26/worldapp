import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquarePlus,
  Compass,
  Clock,
  CheckCircle2,
  Hourglass,
  Activity,
  HelpCircle,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getRoleLabel } from '../../utils/permissions';
import { fetchDashboardData, type DashboardData } from '../../services/dashboardService';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
} from '../../components/ui';

export function DashboardPage() {
  const { user, role } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const displayName =
    user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Citizen';

  useEffect(() => {
    let mounted = true;
    fetchDashboardData(user?.id).then((res) => {
      if (mounted) {
        setData(res);
        setIsLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [user?.id]);

  if (isLoading || !data) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-royal-600" />
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Questions Submitted',
      value: data.stats.totalQuestions,
      icon: HelpCircle,
      badge: 'All time',
      color: 'bg-navy-50 text-navy-700',
    },
    {
      label: 'Active Requests',
      value: data.stats.activeRequests,
      icon: Activity,
      badge: 'In progress',
      color: 'bg-royal-50 text-royal-600',
    },
    {
      label: 'Resolved Requests',
      value: data.stats.resolvedRequests,
      icon: CheckCircle2,
      badge: 'Completed',
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Pending Requests',
      value: data.stats.pendingRequests,
      icon: Hourglass,
      badge: 'Awaiting review',
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  const maxMonthly = Math.max(...data.monthlyActivity.map((m) => m.questions), 1);

  return (
    <div className="space-y-8">
      {/* Welcome Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
              Welcome back, {displayName}
            </h1>
            {role && <Badge variant="primary">{getRoleLabel(role)}</Badge>}
          </div>
          <p className="text-sm text-slate-600">
            Here is an overview of your government service questions, requests, and recommendations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/explore">
            <Button variant="primary" size="sm" leftIcon={<MessageSquarePlus className="w-4 h-4" />}>
              Ask Question
            </Button>
          </Link>
          <Link to="/services">
            <Button variant="outline" size="sm" leftIcon={<Compass className="w-4 h-4" />}>
              Explore Services
            </Button>
          </Link>
          <Link to="/dashboard/requests">
            <Button variant="secondary" size="sm" leftIcon={<Clock className="w-4 h-4" />}>
              Track Requests
            </Button>
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} hoverable>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant="default">{stat.badge}</Badge>
                </div>
                <p className="text-2xl font-bold text-navy-900">{stat.value}</p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Activity Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Question & Resolution Activity</CardTitle>
            <CardDescription>Questions submitted vs. resolved over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-52 flex items-end justify-between gap-3 pt-4">
              {data.monthlyActivity.map((point) => (
                <div key={point.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center gap-1.5 h-36">
                    <div
                      className="w-4 sm:w-5 rounded-t-md bg-navy-800 transition-all"
                      style={{ height: `${(point.questions / maxMonthly) * 100}%` }}
                      title={`Submitted: ${point.questions}`}
                    />
                    <div
                      className="w-4 sm:w-5 rounded-t-md bg-royal-500 transition-all"
                      style={{ height: `${(point.resolved / maxMonthly) * 100}%` }}
                      title={`Resolved: ${point.resolved}`}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{point.month}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-6 text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-navy-800 inline-block" /> Submitted
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-royal-500 inline-block" /> Resolved
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest updates on your account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.activities.map((act) => (
              <div key={act.id} className="flex items-start gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                <div className="w-2 h-2 rounded-full bg-royal-600 mt-2 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-navy-900">{act.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{act.description}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{act.timestamp}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recommended Services & Recently Answered Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recommended Government Services</CardTitle>
              <CardDescription>Popular categories for citizens</CardDescription>
            </div>
            <Link to="/services">
              <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                All
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.recommendedServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.id}
                  to={`/services?category=${service.slug}`}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-royal-500 hover:bg-royal-50/30 transition-all flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-navy-50 text-royal-600 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy-900 truncate">{service.name}</p>
                    <p className="text-xs text-slate-500">{service.questionCount} questions</p>
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recently Answered Questions</CardTitle>
              <CardDescription>Helpful solutions from community experts</CardDescription>
            </div>
            <Link to="/explore">
              <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Explore
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.recentlyAnswered.map((q) => (
              <div
                key={q.id}
                className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="primary">{q.category}</Badge>
                  <Badge variant="success">{q.status}</Badge>
                </div>
                <p className="text-sm font-medium text-navy-900">{q.title}</p>
                <p className="text-xs text-slate-500">
                  {q.answersCount} answers · {q.timeAgo}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
