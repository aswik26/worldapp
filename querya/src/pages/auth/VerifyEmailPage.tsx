import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { MailCheck, Mail, RefreshCw, ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button, Card, CardContent, Input, Badge } from '../../components/ui';
import { supabase } from '../../services/supabaseClient';

export function VerifyEmailPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [resent, setResent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleResend = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setResent(false);

    if (!email.trim()) {
      setError('Please enter your registered email address.');
      return;
    }

    if (!supabase) {
      setError('Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.');
      return;
    }

    setIsLoading(true);
    try {
      const { error: resendError } = await supabase.auth.resend({
        type: 'signup',
        email: email.trim(),
      });
      if (resendError) {
        setError(resendError.message);
      } else {
        setResent(true);
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <Badge variant="primary" className="mb-3">Email Verification</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Verify Your Email</h1>
          <p className="text-sm text-slate-600 mt-1">
            Confirm your email address to activate your QUERYA account.
          </p>
        </div>

        <Card>
          <CardContent className="p-6 sm:p-8 space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-royal-50 text-royal-600 flex items-center justify-center mx-auto">
              <MailCheck className="w-6 h-6" />
            </div>

            <p className="text-sm text-slate-600 text-center leading-relaxed">
              We sent a verification link to your inbox. Click the link in the email to verify your
              account. Didn&apos;t receive it? Enter your email below to resend.
            </p>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {resent && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Verification email resent! Please check your inbox.</span>
              </div>
            )}

            <form onSubmit={handleResend} className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />
              <Button
                type="submit"
                variant="outline"
                size="md"
                isLoading={isLoading}
                leftIcon={<RefreshCw className="w-4 h-4" />}
                className="w-full"
              >
                Resend Verification Email
              </Button>
            </form>

            <div className="pt-4 border-t border-slate-100 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
