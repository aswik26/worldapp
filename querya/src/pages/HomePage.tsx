import { useState } from 'react';
import { ShieldCheck, MessageSquare, Clock, Compass, Search, ArrowRight } from 'lucide-react';
import { APP_NAME, APP_TAGLINE } from '../utils/constants';
import { Button, Card, CardContent, Badge, Input, Modal } from '../components/ui';

export function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pillars = [
    {
      icon: Compass,
      title: 'Explore Services',
      description: 'Browse government service categories with simplified explanations.',
      badge: '10 Categories',
    },
    {
      icon: MessageSquare,
      title: 'Ask & Discuss',
      description: 'Post questions and connect with community experts and citizens.',
      badge: 'Community Q&A',
    },
    {
      icon: Clock,
      title: 'Track Requests',
      description: 'Follow request progress from submission through resolution.',
      badge: 'Live Status',
    },
    {
      icon: ShieldCheck,
      title: 'Verified Guidance',
      description: 'Clear distinction between community answers and official sources.',
      badge: 'Trusted',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-3xl mx-auto">
        <Badge variant="primary" className="mb-4">
          {APP_TAGLINE}
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-bold text-navy-900 tracking-tight mb-4">
          Welcome to {APP_NAME}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
          A modern community-based platform helping citizens understand government services,
          ask questions, connect with experts, and track requests.
        </p>

        <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Search government services, documents, or questions..."
            leftIcon={<Search className="w-4 h-4" />}
          />
          <Button
            variant="primary"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            onClick={() => setIsModalOpen(true)}
            className="shrink-0"
          >
            Preview Modal
          </Button>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Card key={pillar.title} hoverable>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-navy-50 text-royal-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant="navy">{pillar.badge}</Badge>
                </div>
                <h2 className="text-base font-semibold text-navy-900 mb-1.5">
                  {pillar.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="QUERYA Design System"
        description="Reusable modal component with accessible keyboard support."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 leading-relaxed">
          All core UI primitives—buttons, cards, inputs, badges, modals, and navigation—are
          styled with the Navy Blue, Royal Blue, and White government technology palette.
        </p>
      </Modal>
    </div>
  );
}
