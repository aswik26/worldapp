import { ShieldCheck, FileText } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Badge } from '../../components/ui';

const AUDIT_LOGS = [
  { id: 'log-1', actor: 'Admin User', action: 'Updated request REQ-2026-1042 status to Resolved', time: '2026-12-31 11:20' },
  { id: 'log-2', actor: 'Admin User', action: 'Approved Community Expert role for Dr. Kavita Rao', time: '2026-12-31 09:45' },
  { id: 'log-3', actor: 'Admin User', action: 'Removed reported spam question q9', time: '2026-12-30 16:10' },
  { id: 'log-4', actor: 'Admin User', action: 'Featured question q1 on Landing Page', time: '2026-12-30 14:05' },
];

export function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="navy" className="mb-2">Audit &amp; Activity</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Reports &amp; Audit Log</h1>
        <p className="text-sm text-slate-600 mt-1">
          Review platform activity and recorded administrative actions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-royal-600" />
            Administrator Audit Log
          </CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-slate-100">
          {AUDIT_LOGS.map((log) => (
            <div key={log.id} className="py-3.5 flex items-center justify-between gap-4">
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
