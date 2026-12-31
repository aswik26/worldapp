import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button, Card, CardContent, Badge, Input } from '../components/ui';
import { SERVICE_CATEGORIES } from '../data/mockLandingData';

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category');
  const [filter, setFilter] = useState('');

  const filteredCategories = SERVICE_CATEGORIES.filter((cat) => {
    const matchesSearch =
      cat.name.toLowerCase().includes(filter.toLowerCase()) ||
      cat.description.toLowerCase().includes(filter.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Badge variant="primary" className="mb-2">Government Services</Badge>
          <h1 className="text-3xl font-bold text-navy-900">
            {activeCategory
              ? `Category: ${SERVICE_CATEGORIES.find((c) => c.slug === activeCategory)?.name ?? activeCategory}`
              : 'All Government Service Categories'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Explore 10 public service areas with simplified guides and community Q&amp;A.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeCategory && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSearchParams({})}
            >
              Show All
            </Button>
          )}
          <Link to="/">
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Back Home
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-md mb-8">
        <Input
          placeholder="Filter categories..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((cat) => {
          const Icon = cat.icon;
          const isHighlighted = activeCategory === cat.slug;
          return (
            <Card
              key={cat.id}
              hoverable
              className={isHighlighted ? 'ring-2 ring-royal-600' : ''}
            >
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-navy-50 text-royal-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant="navy">{cat.questionCount} questions</Badge>
                </div>
                <h2 className="text-lg font-semibold text-navy-900 mb-1.5">{cat.name}</h2>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">{cat.description}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/explore?q=${encodeURIComponent(cat.name)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-royal-600 hover:text-royal-700"
                  >
                    Browse Questions <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
