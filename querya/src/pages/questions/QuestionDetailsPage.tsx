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
} from 'lucide-react';
import { Button, Card, CardContent, Badge, Textarea } from '../../components/ui';
import { MOCK_FEED } from './QuestionFeedPage';

interface AnswerItem {
  id: string;
  author: string;
  role: string;
  content: string;
  timeAgo: string;
  likes: number;
}

export function QuestionDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const question = MOCK_FEED.find((q) => q.id === id) ?? MOCK_FEED[0];
  const related = MOCK_FEED.filter((q) => q.id !== question.id).slice(0, 2);

  const [isFollowing, setIsFollowing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [answerText, setAnswerText] = useState('');
  const [answers, setAnswers] = useState<AnswerItem[]>([
    {
      id: 'ans-1',
      author: 'Dr. Kavita Rao',
      role: 'Community Expert',
      content:
        'You will need a valid government-issued photo ID, proof of current address (utility bill or bank statement within 3 months), and your previous application receipt if applicable.',
      timeAgo: '1 hour ago',
      likes: 7,
    },
  ]);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePostAnswer = (e: FormEvent) => {
    e.preventDefault();
    if (!answerText.trim()) return;
    setAnswers((prev) => [
      ...prev,
      {
        id: `ans-${Date.now()}`,
        author: 'You',
        role: 'Community Member',
        content: answerText.trim(),
        timeAgo: 'Just now',
        likes: 0,
      },
    ]);
    setAnswerText('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Link to="/questions">
        <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Question Feed
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Question & Answers */}
        <div className="lg:col-span-2 space-y-6">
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

              {/* Supporting Attachments */}
              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-navy-900 mb-2">Supporting Attachments</p>
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 text-xs text-slate-700">
                  <Paperclip className="w-3.5 h-3.5 text-royal-600" />
                  <span>application-checklist.pdf</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Answers Section */}
          <Card>
            <CardContent className="p-6 space-y-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-royal-600" />
                <h2 className="text-lg font-semibold text-navy-900">
                  Answers &amp; Responses ({answers.length})
                </h2>
              </div>

              <div className="space-y-4">
                {answers.map((ans) => (
                  <div
                    key={ans.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-navy-900">{ans.author}</span>
                        <Badge variant="navy">{ans.role}</Badge>
                      </div>
                      <span className="text-xs text-slate-400">{ans.timeAgo}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{ans.content}</p>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-royal-600"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" /> Helpful ({ans.likes})
                    </button>
                  </div>
                ))}
              </div>

              <form onSubmit={handlePostAnswer} className="space-y-3 pt-2 border-t border-slate-100">
                <Textarea
                  label="Write an Answer"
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
