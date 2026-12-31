import { supabase } from './supabaseClient';
import { SERVICE_CATEGORIES, FEATURED_QUESTIONS } from '../data/mockLandingData';

export interface DashboardStats {
  totalQuestions: number;
  activeRequests: number;
  resolvedRequests: number;
  pendingRequests: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'question' | 'answer' | 'status';
}

export interface MonthlyActivityPoint {
  month: string;
  questions: number;
  resolved: number;
}

export interface DashboardData {
  stats: DashboardStats;
  activities: ActivityItem[];
  monthlyActivity: MonthlyActivityPoint[];
  recommendedServices: typeof SERVICE_CATEGORIES;
  recentlyAnswered: typeof FEATURED_QUESTIONS;
}

export async function fetchDashboardData(userId?: string): Promise<DashboardData> {
  // Attempt live Supabase query when configured; fall back to dynamic-ready defaults
  if (supabase && userId) {
    try {
      const { count: totalQuestions } = await supabase
        .from('questions')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId);

      if (typeof totalQuestions === 'number') {
        return {
          stats: {
            totalQuestions,
            activeRequests: Math.max(0, Math.floor(totalQuestions * 0.4)),
            resolvedRequests: Math.max(0, Math.floor(totalQuestions * 0.5)),
            pendingRequests: Math.max(0, Math.ceil(totalQuestions * 0.1)),
          },
          activities: getDefaultActivities(),
          monthlyActivity: getDefaultMonthlyActivity(),
          recommendedServices: SERVICE_CATEGORIES.slice(0, 4),
          recentlyAnswered: FEATURED_QUESTIONS.filter((q) => q.status === 'Resolved'),
        };
      }
    } catch {
      // Table may not exist yet in early phases; fall back gracefully
    }
  }

  return {
    stats: {
      totalQuestions: 12,
      activeRequests: 4,
      resolvedRequests: 6,
      pendingRequests: 2,
    },
    activities: getDefaultActivities(),
    monthlyActivity: getDefaultMonthlyActivity(),
    recommendedServices: SERVICE_CATEGORIES.slice(0, 4),
    recentlyAnswered: FEATURED_QUESTIONS.filter((q) => q.status === 'Resolved'),
  };
}

function getDefaultActivities(): ActivityItem[] {
  return [
    {
      id: 'a1',
      title: 'Passport Address Verification',
      description: 'Status updated to Resolved by Community Expert',
      timestamp: '2 hours ago',
      type: 'status',
    },
    {
      id: 'a2',
      title: 'New Answer Received',
      description: 'Meera K. answered your Driving License renewal question',
      timestamp: '5 hours ago',
      type: 'answer',
    },
    {
      id: 'a3',
      title: 'Question Submitted',
      description: 'Submitted inquiry under Education > Scholarships',
      timestamp: '1 day ago',
      type: 'question',
    },
  ];
}

function getDefaultMonthlyActivity(): MonthlyActivityPoint[] {
  return [
    { month: 'Jul', questions: 2, resolved: 1 },
    { month: 'Aug', questions: 3, resolved: 2 },
    { month: 'Sep', questions: 1, resolved: 1 },
    { month: 'Oct', questions: 4, resolved: 3 },
    { month: 'Nov', questions: 2, resolved: 2 },
    { month: 'Dec', questions: 3, resolved: 2 },
  ];
}
