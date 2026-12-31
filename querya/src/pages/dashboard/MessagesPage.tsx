import { useState, useEffect, type FormEvent } from 'react';
import { Send, MessageSquare, ShieldCheck, Lock } from 'lucide-react';
import { Button, Card, Badge, Input } from '../../components/ui';
import { supabase } from '../../services/supabaseClient';
import { useAuth } from '../../contexts/AuthContext';

interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

interface Conversation {
  id: string;
  participantName: string;
  participantRole: 'Community Expert' | 'Citizen';
  unreadCount: number;
  messages: ChatMessage[];
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    participantName: 'Dr. Kavita Rao',
    participantRole: 'Community Expert',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        sender: 'them',
        text: 'Hello! Feel free to share any questions about your passport address verification.',
        timestamp: '10:15 AM',
      },
    ],
  },
  {
    id: 'conv-2',
    participantName: 'Arjun Mehta',
    participantRole: 'Community Expert',
    unreadCount: 0,
    messages: [],
  },
];

export function MessagesPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState<string>(INITIAL_CONVERSATIONS[0].id);
  const [draft, setDraft] = useState('');

  const activeConv = conversations.find((c) => c.id === activeId) ?? conversations[0];

  useEffect(() => {
    if (!supabase || !user) return;
    const channel = supabase
      .channel('private-messages')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          const row = payload.new as { id: string; content: string; created_at: string };
          setConversations((prev) =>
            prev.map((c) =>
              c.id === activeId
                ? {
                    ...c,
                    messages: [
                      ...c.messages,
                      {
                        id: row.id,
                        sender: 'them',
                        text: row.content,
                        timestamp: new Date(row.created_at).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        }),
                      },
                    ],
                  }
                : c
            )
          );
        }
      )
      .subscribe();

    return () => {
      supabase?.removeChannel(channel);
    };
  }, [activeId, user]);

  const selectConversation = (id: string) => {
    setActiveId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text: draft.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, messages: [...c.messages, newMsg] } : c
      )
    );
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <Badge variant="primary" className="mb-2">Private Messaging</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Messages</h1>
          <p className="text-sm text-slate-600 mt-1">
            One-to-one messaging with your connected participants.
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <Lock className="w-3.5 h-3.5 text-royal-600" />
          <span>Connected users only</span>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 min-h-[480px]">
          {/* Conversation List */}
          <div className="border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50/50 p-3 space-y-1.5">
            <p className="px-2 py-1 text-xs font-semibold text-slate-500 uppercase">
              Conversations
            </p>
            {conversations.map((conv) => {
              const isActive = conv.id === activeId;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => selectConversation(conv.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between gap-2 ${
                    isActive
                      ? 'bg-white shadow-sm border border-slate-200'
                      : 'hover:bg-white/70'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy-900 truncate">
                      {conv.participantName}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{conv.participantRole}</p>
                  </div>
                  {conv.unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-royal-600 text-white text-[11px] font-semibold">
                      {conv.unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Chat Window */}
          <div className="md:col-span-2 flex flex-col">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-navy-900">
                  {activeConv.participantName}
                </span>
                <Badge variant="primary">
                  <ShieldCheck className="w-3 h-3" /> {activeConv.participantRole}
                </Badge>
              </div>
            </div>

            <div className="flex-1 p-5 space-y-3 overflow-y-auto bg-slate-50/30">
              {activeConv.messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-500">
                  <MessageSquare className="w-8 h-8 text-slate-300 mb-2" />
                  <p className="text-sm font-medium text-navy-900">No messages yet</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Start a conversation with {activeConv.participantName}.
                  </p>
                </div>
              ) : (
                activeConv.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'me' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                        msg.sender === 'me'
                          ? 'bg-gradient-to-r from-navy-800 to-royal-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-800'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[11px] text-slate-400 mt-1 px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSend}
              className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2"
            >
              <Input
                placeholder={`Message ${activeConv.participantName}...`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <Button type="submit" variant="primary" size="md" leftIcon={<Send className="w-4 h-4" />}>
                Send
              </Button>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
}
