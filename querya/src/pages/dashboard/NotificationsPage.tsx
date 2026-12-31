import { useState } from 'react';
import {
  Bell,
  MessageSquare,
  CornerDownRight,
  UserPlus,
  UserCheck,
  Mail,
  Clock,
  ShieldAlert,
  CheckCheck,
} from 'lucide-react';
import { Button, Card, CardContent, Badge } from '../../components/ui';

export type NotificationType =
  | 'answer'
  | 'reply'
  | 'connection_received'
  | 'connection_accepted'
  | 'message'
  | 'status_change'
  | 'admin_update';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    type: 'answer',
    title: 'New Answer to Your Question',
    message: 'Dr. Kavita Rao answered "Passport address verification document checklist".',
    timestamp: '10 mins ago',
    isRead: false,
  },
  {
    id: 'n2',
    type: 'connection_received',
    title: 'Connection Request Received',
    message: 'Arjun Mehta sent you a connection request.',
    timestamp: '1 hour ago',
    isRead: false,
  },
  {
    id: 'n3',
    type: 'status_change',
    title: 'Request Status Updated',
    message: 'REQ-2026-1042 status changed to Resolved.',
    timestamp: '3 hours ago',
    isRead: false,
  },
  {
    id: 'n4',
    type: 'message',
    title: 'New Private Message',
    message: 'Dr. Kavita Rao sent you a message.',
    timestamp: 'Yesterday',
    isRead: true,
  },
  {
    id: 'n5',
    type: 'reply',
    title: 'New Reply to Your Answer',
    message: 'Ananya R. replied to your answer on Passport verification.',
    timestamp: '2 days ago',
    isRead: true,
  },
  {
    id: 'n6',
    type: 'connection_accepted',
    title: 'Connection Request Accepted',
    message: 'Dr. Kavita Rao accepted your connection request.',
    timestamp: '3 days ago',
    isRead: true,
  },
  {
    id: 'n7',
    type: 'admin_update',
    title: 'Important Platform Update',
    message: 'Administrator posted an update on Identity Documents verification guidelines.',
    timestamp: '5 days ago',
    isRead: true,
  },
];

const ICON_MAP: Record<NotificationType, typeof Bell> = {
  answer: MessageSquare,
  reply: CornerDownRight,
  connection_received: UserPlus,
  connection_accepted: UserCheck,
  message: Mail,
  status_change: Clock,
  admin_update: ShieldAlert,
};

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="primary" className="mb-2">Notifications</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
            Notification History
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Stay updated on answers, replies, connection requests, messages, and status changes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant={unreadCount > 0 ? 'primary' : 'default'}>
            {unreadCount} unread
          </Badge>
          <Button
            variant="outline"
            size="sm"
            leftIcon={<CheckCheck className="w-4 h-4" />}
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            Mark All Read
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0 divide-y divide-slate-100">
          {notifications.map((n) => {
            const Icon = ICON_MAP[n.type];
            return (
              <div
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={`p-5 flex items-start justify-between gap-4 cursor-pointer transition-colors ${
                  n.isRead ? 'bg-white hover:bg-slate-50' : 'bg-royal-50/40 hover:bg-royal-50/70'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      n.isRead ? 'bg-slate-100 text-slate-500' : 'bg-royal-600 text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-navy-900">{n.title}</p>
                      {!n.isRead && (
                        <span className="w-2 h-2 rounded-full bg-royal-600 inline-block" />
                      )}
                    </div>
                    <p className="text-sm text-slate-600 mt-0.5">{n.message}</p>
                    <p className="text-xs text-slate-400 mt-1">{n.timestamp}</p>
                  </div>
                </div>

                {!n.isRead && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      markAsRead(n.id);
                    }}
                  >
                    Mark read
                  </Button>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
