import { useState } from 'react';
import { Search, UserCheck, UserX } from 'lucide-react';
import { Button, Card, CardContent, Badge, Input, Modal } from '../../components/ui';
import type { UserRole } from '../../types';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  joinedAt: string;
}

const INITIAL_USERS: AdminUser[] = [
  { id: 'u1', name: 'Ananya R.', email: 'ananya@example.com', role: 'citizen', active: true, joinedAt: '2026-11-12' },
  { id: 'u2', name: 'Dr. Kavita Rao', email: 'kavita@example.com', role: 'expert', active: true, joinedAt: '2026-10-05' },
  { id: 'u3', name: 'Vikram S.', email: 'vikram@example.com', role: 'citizen', active: false, joinedAt: '2026-12-01' },
  { id: 'u4', name: 'Admin User', email: 'admin@querya.org', role: 'admin', active: true, joinedAt: '2026-09-01' },
];

export function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(INITIAL_USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');
  const [confirmUser, setConfirmUser] = useState<AdminUser | null>(null);
  const [auditLog, setAuditLog] = useState<string[]>([]);

  const addLog = (entry: string) =>
    setAuditLog((prev) => [`${new Date().toLocaleTimeString()} — ${entry}`, ...prev]);

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleRoleChange = (userId: string, nextRole: UserRole) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: nextRole } : u)));
    addLog(`Updated role for user ${userId} to ${nextRole}`);
  };

  const handleToggleActive = (user: AdminUser) => {
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, active: !u.active } : u)));
    addLog(`${user.active ? 'Deactivated' : 'Activated'} account for ${user.name}`);
    setConfirmUser(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="navy" className="mb-2">User Management</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Registered Users</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as UserRole | 'all')}
          className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-700"
          aria-label="Filter by role"
        >
          <option value="all">All Roles</option>
          <option value="citizen">Citizen</option>
          <option value="expert">Community Expert</option>
          <option value="admin">Administrator</option>
        </select>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3">User</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Joined</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-navy-900">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.email}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium"
                      aria-label={`Role for ${u.name}`}
                    >
                      <option value="citizen">Citizen</option>
                      <option value="expert">Community Expert</option>
                      <option value="admin">Administrator</option>
                    </select>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge variant={u.active ? 'success' : 'danger'}>
                      {u.active ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-500">{u.joinedAt}</td>
                  <td className="px-5 py-3.5 text-right">
                    <Button
                      size="sm"
                      variant={u.active ? 'outline' : 'primary'}
                      leftIcon={u.active ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                      onClick={() => setConfirmUser(u)}
                    >
                      {u.active ? 'Deactivate' : 'Activate'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {auditLog.length > 0 && (
        <Card>
          <CardContent className="p-4 space-y-1">
            <p className="text-xs font-semibold text-navy-900">Recent Audit Log</p>
            {auditLog.slice(0, 5).map((entry, idx) => (
              <p key={idx} className="text-xs text-slate-600">{entry}</p>
            ))}
          </CardContent>
        </Card>
      )}

      <Modal
        isOpen={Boolean(confirmUser)}
        onClose={() => setConfirmUser(null)}
        title={confirmUser?.active ? 'Deactivate User Account?' : 'Activate User Account?'}
        description={`Are you sure you want to ${confirmUser?.active ? 'deactivate' : 'activate'} ${confirmUser?.name}?`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmUser(null)}>Cancel</Button>
            <Button
              variant={confirmUser?.active ? 'danger' : 'primary'}
              onClick={() => confirmUser && handleToggleActive(confirmUser)}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          This action will be recorded in the administrator audit log.
        </p>
      </Modal>
    </div>
  );
}
