import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle2, Circle, MessageSquare, ShieldCheck } from 'lucide-react';
import { Card, CardContent, Badge } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import type { RequestStatus } from '../../types';

const ALL_STATUSES: RequestStatus[] = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Waiting for Information',
  'Resolved',
  'Closed',
];

interface StatusHistoryEntry {
  status: RequestStatus;
  date: string;
  note: string;
}

interface TrackedRequest {
  id: string;
  questionId: string;
  title: string;
  category: string;
  submittedAt: string;
  currentStatus: RequestStatus;
  latestUpdate: string;
  relatedAnswersCount: number;
  history: StatusHistoryEntry[];
}

const INITIAL_REQUESTS: TrackedRequest[] = [
  {
    id: 'REQ-2026-1042',
    questionId: 'q1',
    title: 'Passport address verification document checklist',
    category: 'Identity Documents',
    submittedAt: '2026-12-28',
    currentStatus: 'Resolved',
    latestUpdate: 'Community Expert provided verified document checklist and portal link.',
    relatedAnswersCount: 6,
    history: [
      { status: 'Submitted', date: '2026-12-28 09:30', note: 'Request submitted by citizen.' },
      { status: 'Under Review', date: '2026-12-28 11:15', note: 'Assigned to Identity Documents queue.' },
      { status: 'In Progress', date: '2026-12-29 14:00', note: 'Expert reviewing address proof options.' },
      { status: 'Resolved', date: '2026-12-30 10:20', note: 'Answer marked helpful and resolved.' },
    ],
  },
  {
    id: 'REQ-2026-1049',
    questionId: 'q2',
    title: 'State undergraduate merit scholarship eligibility',
    category: 'Education',
    submittedAt: '2026-12-30',
    currentStatus: 'In Progress',
    latestUpdate: 'Waiting for confirmation of state domicile certificate requirement.',
    relatedAnswersCount: 4,
    history: [
      { status: 'Submitted', date: '2026-12-30 08:45', note: 'Request submitted by citizen.' },
      { status: 'Under Review', date: '2026-12-30 12:10', note: 'Reviewed by Education moderator.' },
      { status: 'In Progress', date: '2026-12-31 09:00', note: 'Community Expert is drafting guidance.' },
    ],
  },
];

export function RequestsPage() {
  const { hasPermission } = useAuth();
  const canUpdateStatus = hasPermission('request:update_status');
  const [requests, setRequests] = useState<TrackedRequest[]>(INITIAL_REQUESTS);

  const handleStatusChange = (reqId: string, nextStatus: RequestStatus) => {
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setRequests((prev) =>
      prev.map((r) =>
        r.id === reqId
          ? {
              ...r,
              currentStatus: nextStatus,
              latestUpdate: `Status updated to ${nextStatus} by Administrator.`,
              history: [
                ...r.history,
                { status: nextStatus, date: now, note: `Updated to ${nextStatus}.` },
              ],
            }
          : r
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="primary" className="mb-2">Request Tracking</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Track Your Requests</h1>
        <p className="text-sm text-slate-600 mt-1">
          Follow the real-time progress of your submitted questions and service inquiries.
        </p>
      </div>

      <div className="space-y-6">
        {requests.map((req) => {
          const currentIndex = ALL_STATUSES.indexOf(req.currentStatus);
          return (
            <Card key={req.id}>
              <CardContent className="p-6 space-y-5">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-semibold text-royal-700 bg-royal-50 px-2.5 py-0.5 rounded-md">
                        {req.id}
                      </span>
                      <Badge variant="navy">{req.category}</Badge>
                      <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Submitted {req.submittedAt}
                      </span>
                    </div>
                    <h2 className="text-lg font-semibold text-navy-900">{req.title}</h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        req.currentStatus === 'Resolved' || req.currentStatus === 'Closed'
                          ? 'success'
                          : req.currentStatus === 'Waiting for Information'
                          ? 'warning'
                          : 'info'
                      }
                    >
                      {req.currentStatus}
                    </Badge>
                    {canUpdateStatus && (
                      <select
                        value={req.currentStatus}
                        onChange={(e) =>
                          handleStatusChange(req.id, e.target.value as RequestStatus)
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                        aria-label={`Update status for ${req.id}`}
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>

                {/* Visual Progress Timeline */}
                <div className="overflow-x-auto pb-2">
                  <div className="flex items-center justify-between min-w-[560px] gap-2">
                    {ALL_STATUSES.map((status, idx) => {
                      const isDone = idx <= currentIndex;
                      return (
                        <div key={status} className="flex-1 flex flex-col items-center text-center">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center mb-1.5 ${
                              isDone
                                ? 'bg-royal-600 text-white'
                                : 'bg-slate-100 text-slate-400 border border-slate-200'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <Circle className="w-3.5 h-3.5" />
                            )}
                          </div>
                          <span
                            className={`text-[11px] font-medium ${
                              isDone ? 'text-navy-900' : 'text-slate-400'
                            }`}
                          >
                            {status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Latest Update & Related Answers */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-slate-700">
                    <span className="font-semibold text-navy-900">Latest Update: </span>
                    {req.latestUpdate}
                  </div>
                  <Link
                    to={`/questions/${req.questionId}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-600 hover:text-royal-700 shrink-0"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    {req.relatedAnswersCount} Related Answers
                  </Link>
                </div>

                {/* Status History */}
                <div>
                  <p className="text-xs font-semibold text-navy-900 mb-2 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-royal-600" />
                    Status History
                  </p>
                  <div className="space-y-1.5">
                    {req.history.map((h, i) => (
                      <div key={i} className="flex items-start justify-between text-xs text-slate-600">
                        <span>
                          <strong className="text-navy-900">{h.status}:</strong> {h.note}
                        </span>
                        <span className="text-slate-400 shrink-0 ml-3">{h.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
