# QUERYA Database Architecture (Supabase PostgreSQL)

## Tables
1. `profiles` — User profile data, privacy flags (`share_location`, `share_interests`, `allow_connections`), and account status.
2. `user_roles` — Role assignment (`citizen`, `expert`, `admin`).
3. `service_categories` — Government service categories.
4. `questions` — Submitted citizen questions with category, status, and tags.
5. `answers` — Community and expert answers with helpfulness and like counts.
6. `replies` — Nested replies to answers.
7. `connections` — Participant connection requests and accepted relationships.
8. `messages` — Private one-to-one messages (enabled for Supabase Realtime).
9. `notifications` — User notifications with read/unread state.
10. `request_status_history` — Audit trail of request status transitions.
11. `attachments` — Supporting files linked to questions.
12. `reports` — Content moderation reports.
13. `admin_activity_logs` — Administrator audit log.

## Security
All tables have Row Level Security (RLS) enabled. Users can only modify their own profiles, questions, answers, messages, and notifications.
