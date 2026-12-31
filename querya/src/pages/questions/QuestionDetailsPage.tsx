import { useState, type FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Paperclip,
  Share2,
  Bookmark,
  MessageSquare,
  Send,
  ThumbsUp,
  CheckCircle2,
  Edit3,
  Trash2,
  CornerDownRight,
  ShieldCheck,
} from 'lucide-react';
import { Button, Card, CardContent, Badge, Textarea, Input } from '../../components/ui';
import { MOCK_FEED } from './QuestionFeedPage';
import { useAuth } from '../../contexts/AuthContext';
import { getRoleLabel } from '../../utils/permissions';
import {
  createAnswer,
  updateAnswer,
  deleteAnswer,
  createReply,
  type AnswerItem,
} from '../../services/answerService';

export function QuestionDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { user, role, isAuthenticated } = useAuth();
  const question = MOCK_FEED.find((q) => q.id === id) ?? MOCK_FEED[0];
  const related = MOCK_FEED.filter((q) => q.id !== question.id).slice(0, 2);

  const currentUserId = user?.id || 'local-user';
  const currentUserName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'You';
  const currentUserRole = role ? getRoleLabel(role) : 'Citizen';

  const [isFollowing, setIsFollowing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [answerText, setAnswerText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const [answers, setAnswers] = useState<AnswerItem[]>([
    {
      id: 'ans-1',
      questionId: question.id,
      authorId: 'expert-1',
      authorName: 'Dr. Kavita Rao',
      authorRole: 'Community Expert',
      content:
        'You will need a valid government-issued photo ID, proof of current address (utility bill or bank statement within 3 months), and your previous application receipt if applicable.',
      createdAt: '1 hour ago',
      likes: 7,
      isHelpful: true,
      replies: [
        {
          id: 'rep-1',
          answerId: 'ans-1',
          authorId: 'citizen-2',
          authorName: 'Ananya R.',
          authorRole: 'Citizen',
          content: 'Thank you! Does a digital bank statement work?',
          createdAt: '40 mins ago',
        },
      ],
    },
  ]);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePostAnswer = async (e: FormEvent) => {
    e.preventDefault();
    if (!answerText.trim()) return;
    const created = await createAnswer(
      question.id,
      answerText.trim(),
      user?.id,
      currentUserName,
      currentUserRole as AnswerItem['authorRole']
    );
    setAnswers((prev) => [...prev, created]);
    setAnswerText('');
  };

  const handleSaveEdit = async (answerId: string) => {
    if (!editText.trim()) return;
    await updateAnswer(answerId, editText.trim());
    setAnswers((prev) =>
      prev.map((a) => (a.id === answerId ? { ...a, content: editText.trim() } : a))
    );
    setEditingId(null);
    setEditText('');
  };

  const handleDeleteAnswer = async (answerId: string) => {
    await deleteAnswer(answerId);
    setAnswers((prev) => prev.filter((a) => a.id !== answerId));
  };

  const handleLike = (answerId: string) => {
    setAnswers((prev) =>
      prev.map((a) => (a.id === answerId ? { ...a, likes: a.likes + 1 } : a))
    );
  };

  const handleToggleHelpful = (answerId: string) => {
    setAnswers((prev) =>
      prev.map((a) => (a.id === answerId ? { ...a, isHelpful: !a.isHelpful } : a))
    );
  };

  const handlePostReply = async (e: FormEvent, answerId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const reply = await createReply(
      answerId,
      replyText.trim(),
      user?.id,
      currentUserName,
      currentUserRole as AnswerItem['authorRole']
    );
    setAnswers((prev) =>
      prev.map((a) => (a.id === answerId ? { ...a, replies: [...a.replies, reply] } : a))
    );
    setReplyText('');
    setReplyingTo(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Link to="/questions">
        <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Question Feed
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Question Card */}
          <Card>
            <CardContent className="p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="primary">{question.category}</Badge>
                  <Badge
                    variant={
                      question.status === 'Resolved'
                        ? 'success'
                        : question.status === 'In Progress'
                        ? 'info'
                        : 'warning'
                    }
                  >
                    {question.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant={isFollowing ? 'primary' : 'outline'}
                    size="sm"
                    leftIcon={<Bookmark className="w-3.5 h-3.5" />}
                    onClick={() => setIsFollowing((f) => !f)}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Share2 className="w-3.5 h-3.5" />}
                    onClick={handleShare}
                  >
                    {copied ? 'Copied!' : 'Share'}
                  </Button>
                </div>
              </div>

              <h1 className="text-2xl font-bold text-navy-900">{question.title}</h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span>
                  Posted by <strong className="text-navy-900">{question.authorName}</strong> ({question.authorRole})
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {question.timeAgo}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {question.location}
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{question.description}</p>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-navy-900 mb-2">Supporting Attachments</p>
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 text-xs text-slate-700">
                  <Paperclip className="w-3.5 h-3.5 text-royal-600" />
                  <span>application-checklist.pdf</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Answers & Discussion */}
          <Card>
            <CardContent className="p-6 space-y-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-royal-600" />
                <h2 className="text-lg font-semibold text-navy-900">
                  Answers &amp; Discussion ({answers.length})
                </h2>
              </div>

              <div className="space-y-4">
                {answers.map((ans) => {
                  const isOwn = ans.authorId === currentUserId;
                  const isExpert = ans.authorRole === 'Community Expert';
                  return (
                    <div
                      key={ans.id}
                      className={`p-4 rounded-xl border space-y-3 ${
                        ans.isHelpful
                          ? 'border-emerald-200 bg-emerald-50/30'
                          : 'border-slate-200 bg-slate-50/50'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-navy-900">{ans.authorName}</span>
                          <Badge variant={isExpert ? 'primary' : 'default'}>
                            {isExpert && <ShieldCheck className="w-3 h-3" />}
                            {ans.authorRole}
                          </Badge>
                          {ans.isHelpful && <Badge variant="success">Helpful Answer</Badge>}
                        </div>
                        <span className="text-xs text-slate-400">{ans.createdAt}</span>
                      </div>

                      {editingId === ans.id ? (
                        <div className="space-y-2">
                          <Textarea
                            rows={3}
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                          />
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleSaveEdit(ans.id)}>
                              Save
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-700 leading-relaxed">{ans.content}</p>
                      )}

                      {/* Answer Actions */}
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                        <button
                          type="button"
                          onClick={() => handleLike(ans.id)}
                          className="inline-flex items-center gap-1 font-medium hover:text-royal-600"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" /> Like ({ans.likes})
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleHelpful(ans.id)}
                          className="inline-flex items-center gap-1 font-medium hover:text-emerald-600"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {ans.isHelpful ? 'Marked Helpful' : 'Mark Helpful'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setReplyingTo(replyingTo === ans.id ? null : ans.id)}
                          className="inline-flex items-center gap-1 font-medium hover:text-navy-900"
                        >
                          <CornerDownRight className="w-3.5 h-3.5" /> Reply
                        </button>
                        {isOwn && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(ans.id);
                                setEditText(ans.content);
                              }}
                              className="inline-flex items-center gap-1 font-medium hover:text-royal-600"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteAnswer(ans.id)}
                              className="inline-flex items-center gap-1 font-medium text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                          </>
                        )}
                      </div>

                      {/* Nested Replies */}
                      {ans.replies.length > 0 && (
                        <div className="pl-4 border-l-2 border-slate-200 space-y-2 mt-2">
                          {ans.replies.map((rep) => (
                            <div key={rep.id} className="text-xs bg-white p-2.5 rounded-lg border border-slate-100">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-semibold text-navy-900">{rep.authorName}</span>
                                <span className="text-slate-400">{rep.createdAt}</span>
                              </div>
                              <p className="text-slate-600">{rep.content}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {replyingTo === ans.id && (
                        <form onSubmit={(e) => handlePostReply(e, ans.id)} className="flex gap-2 pt-2">
                          <Input
                            placeholder="Write a reply..."
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                          />
                          <Button type="submit" size="sm">
                            Reply
                          </Button>
                        </form>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit Answer Form */}
              <form onSubmit={handlePostAnswer} className="space-y-3 pt-3 border-t border-slate-100">
                <Textarea
                  label={isAuthenticated ? 'Write an Answer' : 'Write an Answer (Sign in recommended)'}
                  rows={3}
                  placeholder="Share clear, helpful guidance..."
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                />
                <Button type="submit" variant="primary" size="sm" leftIcon={<Send className="w-4 h-4" />}>
                  Post Answer
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar: Related Questions */}
        <div className="space-y-4">
          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="text-sm font-semibold text-navy-900">Related Questions</h3>
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/questions/${rel.id}`}
                  className="block p-3 rounded-xl border border-slate-200 hover:border-royal-500 transition-colors"
                >
                  <p className="text-xs font-semibold text-navy-900 line-clamp-2">{rel.title}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{rel.answersCount} answers</p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
