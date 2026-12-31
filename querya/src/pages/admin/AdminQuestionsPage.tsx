import { useState } from 'react';
import { Trash2, Star, Flag } from 'lucide-react';
import { Button, Card, CardContent, Badge, Modal } from '../../components/ui';
import type { RequestStatus } from '../../types';

interface AdminQuestion {
  id: string;
  title: string;
  category: string;
  status: RequestStatus;
  reported: boolean;
  featured: boolean;
}

const INITIAL_QUESTIONS: AdminQuestion[] = [
  { id: 'q1', title: 'What documents are needed for a first-time passport address verification?', category: 'Identity Documents', status: 'Resolved', reported: false, featured: true },
  { id: 'q2', title: 'How do I check eligibility for the state undergraduate merit scholarship?', category: 'Education', status: 'In Progress', reported: false, featured: true },
  { id: 'q9', title: 'Spam link promotion for unofficial visa agency', category: 'Identity Documents', status: 'Under Review', reported: true, featured: false },
];

export function AdminQuestionsPage() {
  const [questions, setQuestions] = useState<AdminQuestion[]>(INITIAL_QUESTIONS);
  const [deleteTarget, setDeleteTarget] = useState<AdminQuestion | null>(null);

  const toggleFeatured = (id: string) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, featured: !q.featured } : q)));
  };

  const updateStatus = (id: string, status: RequestStatus) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setQuestions((prev) => prev.filter((q) => q.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="navy" className="mb-2">Content Moderation</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Question Management</h1>
        <p className="text-sm text-slate-600 mt-1">
          Review reported questions, manage featured items, and update request statuses.
        </p>
      </div>

      <div className="space-y-4">
        {questions.map((q) => (
          <Card key={q.id}>
            <CardContent className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{q.category}</Badge>
                  {q.reported && (
                    <Badge variant="danger">
                      <Flag className="w-3 h-3" /> Reported
                    </Badge>
                  )}
                  {q.featured && (
                    <Badge variant="warning">
                      <Star className="w-3 h-3" /> Featured
                    </Badge>
                  )}
                </div>
                <p className="text-base font-semibold text-navy-900">{q.title}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <select
                  value={q.status}
                  onChange={(e) => updateStatus(q.id, e.target.value as RequestStatus)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                  aria-label={`Status for ${q.id}`}
                >
                  {(['Submitted', 'Under Review', 'In Progress', 'Waiting for Information', 'Resolved', 'Closed'] as RequestStatus[]).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <Button size="sm" variant="outline" onClick={() => toggleFeatured(q.id)}>
                  {q.featured ? 'Unfeature' : 'Feature'}
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  onClick={() => setDeleteTarget(q)}
                >
                  Remove
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Remove Question?"
        description="This will permanently remove the selected question from QUERYA."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={confirmDelete}>Remove Content</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">{deleteTarget?.title}</p>
      </Modal>
    </div>
  );
}
