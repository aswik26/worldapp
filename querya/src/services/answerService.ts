import { supabase } from './supabaseClient';

export interface ReplyItem {
  id: string;
  answerId: string;
  authorId: string;
  authorName: string;
  authorRole: 'Citizen' | 'Community Expert' | 'Administrator';
  content: string;
  createdAt: string;
}

export interface AnswerItem {
  id: string;
  questionId: string;
  authorId: string;
  authorName: string;
  authorRole: 'Citizen' | 'Community Expert' | 'Administrator';
  content: string;
  createdAt: string;
  likes: number;
  isHelpful: boolean;
  replies: ReplyItem[];
}

export async function createAnswer(
  questionId: string,
  content: string,
  userId?: string,
  authorName = 'You',
  authorRole: AnswerItem['authorRole'] = 'Citizen'
): Promise<AnswerItem> {
  if (supabase && userId) {
    try {
      const { data, error } = await supabase
        .from('answers')
        .insert({ question_id: questionId, user_id: userId, content })
        .select('id, created_at')
        .single();
      if (!error && data) {
        return {
          id: data.id,
          questionId,
          authorId: userId,
          authorName,
          authorRole,
          content,
          createdAt: new Date(data.created_at).toLocaleString(),
          likes: 0,
          isHelpful: false,
          replies: [],
        };
      }
    } catch {
      // Fallback if table not migrated yet
    }
  }

  return {
    id: `ans-${Date.now()}`,
    questionId,
    authorId: userId || 'local-user',
    authorName,
    authorRole,
    content,
    createdAt: 'Just now',
    likes: 0,
    isHelpful: false,
    replies: [],
  };
}

export async function updateAnswer(answerId: string, content: string): Promise<void> {
  if (supabase) {
    try {
      await supabase.from('answers').update({ content }).eq('id', answerId);
    } catch {
      // Ignore if table not migrated
    }
  }
}

export async function deleteAnswer(answerId: string): Promise<void> {
  if (supabase) {
    try {
      await supabase.from('answers').delete().eq('id', answerId);
    } catch {
      // Ignore if table not migrated
    }
  }
}

export async function createReply(
  answerId: string,
  content: string,
  userId?: string,
  authorName = 'You',
  authorRole: ReplyItem['authorRole'] = 'Citizen'
): Promise<ReplyItem> {
  if (supabase && userId) {
    try {
      const { data, error } = await supabase
        .from('replies')
        .insert({ answer_id: answerId, user_id: userId, content })
        .select('id, created_at')
        .single();
      if (!error && data) {
        return {
          id: data.id,
          answerId,
          authorId: userId,
          authorName,
          authorRole,
          content,
          createdAt: new Date(data.created_at).toLocaleString(),
        };
      }
    } catch {
      // Fallback
    }
  }

  return {
    id: `rep-${Date.now()}`,
    answerId,
    authorId: userId || 'local-user',
    authorName,
    authorRole,
    content,
    createdAt: 'Just now',
  };
}
