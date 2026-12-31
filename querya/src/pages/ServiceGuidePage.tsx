import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  Users,
  FileText,
  CheckCircle2,
  ListOrdered,
  AlertTriangle,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';
import { Button, Card, CardContent, Badge } from '../components/ui';
import { SERVICE_GUIDES } from '../data/serviceGuides';

export function ServiceGuidePage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = SERVICE_GUIDES.find((g) => g.slug === slug) ?? SERVICE_GUIDES[0];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Link to="/services">
        <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Services
        </Button>
      </Link>

      {/* Header + Verified Notice */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">{guide.category}</Badge>
          <Badge variant="success">
            <ShieldCheck className="w-3 h-3" /> Simplified Reference Guide
          </Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">{guide.title}</h1>
        <p className="text-xs text-slate-500">{guide.lastVerified}</p>
      </div>

      {/* Clear Distinction Banner */}
      <div className="p-4 rounded-xl bg-navy-50 border border-navy-100 text-xs text-navy-800 flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-royal-600 shrink-0 mt-0.5" />
        <span>
          <strong>Official vs. Community Information:</strong> This guide summarizes general
          procedures in simple English. Always confirm exact rules, fees, and deadlines on the{' '}
          <strong>Official Source Links</strong> below.
        </span>
      </div>

      {/* 1. What is this service? */}
      <Card>
        <CardContent className="p-6 space-y-2">
          <h2 className="text-lg font-semibold text-navy-900">1. What is this service?</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{guide.whatIsIt}</p>
        </CardContent>
      </Card>

      {/* 2. Who can apply? & 4. Eligibility */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-royal-600" />
              <h2 className="text-base font-semibold text-navy-900">2. Who can apply?</h2>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              {guide.whoCanApply.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-royal-600" />
              <h2 className="text-base font-semibold text-navy-900">4. Eligibility requirements</h2>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              {guide.eligibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* 3. Required documents */}
      <Card>
        <CardContent className="p-6 space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-royal-600" />
            <h2 className="text-lg font-semibold text-navy-900">3. Required documents</h2>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
            {guide.requiredDocuments.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* 5. Application procedure */}
      <Card>
        <CardContent className="p-6 space-y-3">
          <div className="flex items-center gap-2">
            <ListOrdered className="w-4 h-4 text-royal-600" />
            <h2 className="text-lg font-semibold text-navy-900">5. Application procedure</h2>
          </div>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700">
            {guide.applicationSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </CardContent>
      </Card>

      {/* 6. Important instructions */}
      <Card>
        <CardContent className="p-6 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <h2 className="text-lg font-semibold text-navy-900">6. Important instructions</h2>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
            {guide.importantInstructions.map((inst) => (
              <li key={inst}>{inst}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* 7. Frequently asked questions */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-royal-600" />
            <h2 className="text-lg font-semibold text-navy-900">7. Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <p className="text-sm font-semibold text-navy-900">{faq.question}</p>
                <p className="text-sm text-slate-600 mt-1">{faq.answer}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 8. Official source links */}
      <Card>
        <CardContent className="p-6 space-y-3">
          <h2 className="text-lg font-semibold text-navy-900">8. Official source links</h2>
          <div className="flex flex-wrap gap-3">
            {guide.officialLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold hover:bg-royal-700 transition-colors"
              >
                <span>{link.label}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
