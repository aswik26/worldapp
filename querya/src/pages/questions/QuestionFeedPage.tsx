import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, MapPin, PlusCircle, Clock, ArrowRight } from 'lucide-react';
import { Button, Card, CardContent, Badge } from '../../components/ui';
import { SERVICE_CATEGORIES, FEATURED_QUESTIONS } from '../../data/mockLandingData';

export type FeedSort = 'latest' | 'popular' | 'unanswered';

export interface FeedQuestion {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: 'Submitted' | 'Under Review' | 'In Progress' | 'Resolved';
  answersCount: number;
  authorName: string;
  authorRole: 'Citizen' | 'Community Expert';
  timeAgo: string;
  createdAt: number;
  tags: string[];
}

export const MOCK_FEED: FeedQuestion[] = [
  ...FEATURED_QUESTIONS.map((q, idx) => ({
    id: q.id,
    title: q.title,
    description:
      'Looking for clear step-by-step guidance on required documents, eligibility, and where to submit the application.',
    category: q.category,
    location: ['New Delhi', 'Bengaluru', 'Mumbai', 'Chennai'][idx % 4],
    status: q.status,
    answersCount: q.answersCount,
    authorName: q.author,
    authorRole: (idx % 2 === 0 ? 'Citizen' : 'Community Expert') as 'Citizen' | 'Community Expert',
    timeAgo: q.timeAgo,
    createdAt: Date.now() - idx * 3600_000,
    tags: [q.category.toLowerCase().split(' ')[0], 'guidance'],
  })),
  {
    id: 'q5',
    title: 'How to apply for subsidized crop insurance before the monsoon deadline?',
    description:
      'I am a smallholder farmer looking for the exact portal link and land record documents needed.',
    category: 'Agriculture',
    location: 'Pune',
    status: 'Submitted',
    answersCount: 0,
    authorName: 'Suresh M.',
    authorRole: 'Citizen',
    timeAgo: '30 mins ago',
    createdAt: Date.now() - 1800_000,
    tags: ['agriculture', 'insurance'],
  },
];

const PAGE_SIZE = 3;

export function QuestionFeedPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<FeedSort>('latest');
  const [page, setPage] = useState(1);

  const filteredAndSorted = useMemo(() => {
    let list =
      selectedCategory === 'All'
        ? MOCK_FEED
        : MOCK_FEED.filter((q) => q.category === selectedCategory);

    if (sortBy === 'unanswered') {
      list = list.filter((q) => q.answersCount === 0);
    } else if (sortBy === 'popular') {
      list = [...list].sort((a, b) => b.answersCount - a.answersCount);
    } else {
      list = [...list].sort((a, b) => b.createdAt - a.createdAt);
    }
    return list;
  }, [selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const paginated = filteredAndSorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="primary" className="mb-2">Community Q&amp;A</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
            Community Question Feed
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Browse questions submitted by community members and help each other navigate services.
          </p>
        </div>

        <Link to="/questions/new">
          <Button variant="primary" leftIcon={<PlusCircle className="w-4 h-4" />}>
            Post a Question
          </Button>
        </Link>
      </div>

      {/* Category Filter + Sorting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['All', ...SERVICE_CATEGORIES.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-navy-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value as FeedSort);
            setPage(1);
          }}
          className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shrink-0"
          aria-label="Sort questions"
        >
          <option value="latest">Latest</option>
          <option value="popular">Most Popular</option>
          <option value="unanswered">Unanswered</option>
        </select>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {paginated.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-sm text-slate-500">
              No questions match this filter.
            </CardContent>
          </Card>
        ) : (
          paginated.map((q) => (
            <Card key={q.id} hoverable>
              <CardContent className="p-6 space-y-4">
                {/* User Profile Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy-800 to-royal-600 text-white font-semibold text-sm flex items-center justify-center shrink-0">
                      {q.authorName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-navy-900">{q.authorName}</span>
                        <Badge variant="default">{q.authorRole}</Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {q.timeAgo}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {q.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Badge
                    variant={
                      q.status === 'Resolved'
                        ? 'success'
                        : q.status === 'In Progress'
                        ? 'info'
                        : 'warning'
                    }
                  >
                    {q.status}
                  </Badge>
                </div>

                {/* Question Title & Description */}
                <div>
                  <h2 className="text-lg font-semibold text-navy-900 mb-1.5">{q.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {q.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="primary">{q.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <MessageSquare className="w-3.5 h-3.5" />
                      {q.answersCount} answers
                    </span>
                  </div>

                  <Link to={`/questions/${q.id}`}>
                    <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                      View Details
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="text-xs font-medium text-slate-600 px-2">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

