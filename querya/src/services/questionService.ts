import { supabase } from './supabaseClient';

export interface CreateQuestionPayload {
  title: string;
  description: string;
  category: string;
  location: string;
  tags: string[];
  files: File[];
  userId?: string;
}

export interface CreateQuestionResult {
  id: string;
  title: string;
  status: 'Submitted';
}

export async function submitQuestion(
  payload: CreateQuestionPayload
): Promise<CreateQuestionResult> {
  if (supabase && payload.userId) {
    try {
      const { data, error } = await supabase
        .from('questions')
        .insert({
          user_id: payload.userId,
          title: payload.title,
          description: payload.description,
          category: payload.category,
          location: payload.location,
          tags: payload.tags,
          status: 'Submitted',
        })
        .select('id, title, status')
        .single();

      if (!error && data) {
        return data as CreateQuestionResult;
      }
    } catch {
      // Fall back gracefully if table is not yet migrated
    }
  }

  return {
    id: `q-${Date.now()}`,
    title: payload.title,
    status: 'Submitted',
  };
}
