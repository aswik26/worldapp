import { useState } from 'react';
import {
  UserPlus,
  Check,
  X,
  MapPin,
  ShieldCheck,
  Lock,
  Users,
  Search,
} from 'lucide-react';
import { Button, Card, CardContent, Badge, Input } from '../../components/ui';

interface Participant {
  id: string;
  name: string;
  role: 'Citizen' | 'Community Expert';
  skills: string[];
  interests: string[];
  location: string;
  shareLocation: boolean;
  shareInterests: boolean;
  status: 'none' | 'pending_sent' | 'pending_received' | 'connected';
}

const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: 'p1',
    name: 'Dr. Kavita Rao',
    role: 'Community Expert',
    skills: ['Passport & Visa', 'Identity Documents', 'Legal Aid'],
    interests: ['Identity Documents', 'Social Welfare'],
    location: 'New Delhi',
    shareLocation: true,
    shareInterests: true,
    status: 'connected',
  },
  {
    id: 'p2',
    name: 'Arjun Mehta',
    role: 'Community Expert',
    skills: ['Scholarships', 'Student Loans', 'Education Policy'],
    interests: ['Education', 'Employment'],
    location: 'Bengaluru',
    shareLocation: true,
    shareInterests: true,
    status: 'pending_received',
  },
  {
    id: 'p3',
    name: 'Meera Krishnan',
    role: 'Citizen',
    skills: ['Driving License', 'RTO Procedures'],
    interests: ['Transportation', 'Housing'],
    location: 'Chennai',
    shareLocation: false,
    shareInterests: true,
    status: 'none',
  },
];

export function ConnectionsPage() {
  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [search, setSearch] = useState('');
  const [privacyShareLocation, setPrivacyShareLocation] = useState(true);
  const [privacyAllowRequests, setPrivacyAllowRequests] = useState(true);

  const handleConnect = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'pending_sent' } : p))
    );
  };

  const handleAccept = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'connected' } : p))
    );
  };

  const handleReject = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'none' } : p))
    );
  };

  const filtered = participants.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  const incomingRequests = participants.filter((p) => p.status === 'pending_received');
  const connectedList = participants.filter((p) => p.status === 'connected');

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="primary" className="mb-2">Community Network</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
            Participant Connections
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Discover community experts and citizens, manage connection requests, and control your privacy.
          </p>
        </div>
      </div>

      {/* Privacy Controls */}
      <Card>
        <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-navy-50 text-royal-600 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy-900">Privacy Controls</p>
              <p className="text-xs text-slate-500">
                Only information you agree to share is visible to other participants.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={privacyShareLocation}
                onChange={(e) => setPrivacyShareLocation(e.target.checked)}
                className="rounded border-slate-300 text-royal-600"
              />
              <span>Share my location</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={privacyAllowRequests}
                onChange={(e) => setPrivacyAllowRequests(e.target.checked)}
                className="rounded border-slate-300 text-royal-600"
              />
              <span>Allow connection requests</span>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Incoming Requests */}
      {incomingRequests.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-navy-900">
            Pending Connection Requests ({incomingRequests.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {incomingRequests.map((p) => (
              <Card key={p.id}>
                <CardContent className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-navy-900">{p.name}</span>
                      <Badge variant="primary">{p.role}</Badge>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Skills: {p.skills.join(', ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant="primary"
                      leftIcon={<Check className="w-3.5 h-3.5" />}
                      onClick={() => handleAccept(p.id)}
                    >
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      leftIcon={<X className="w-3.5 h-3.5" />}
                      onClick={() => handleReject(p.id)}
                    >
                      Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Connected Participants */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-royal-600" />
          <h2 className="text-lg font-semibold text-navy-900">
            Connected Participants ({connectedList.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {connectedList.map((p) => (
            <Card key={p.id}>
              <CardContent className="p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-navy-900">{p.name}</span>
                    <Badge variant="success">Connected</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{p.skills.join(' · ')}</p>
                </div>
                {p.shareLocation && (
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5" /> {p.location}
                  </span>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Discover Participants */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-navy-900">Discover Members &amp; Experts</h2>
          <div className="w-full sm:w-72">
            <Input
              placeholder="Search by name or skill..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <Card key={p.id} hoverable>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-navy-900">{p.name}</span>
                  <Badge variant={p.role === 'Community Expert' ? 'primary' : 'default'}>
                    {p.role === 'Community Expert' && <ShieldCheck className="w-3 h-3" />}
                    {p.role}
                  </Badge>
                </div>

                {p.shareLocation && (
                  <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {p.location}
                  </p>
                )}

                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase mb-1">
                    Skills &amp; Expertise
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.skills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-md bg-navy-50 text-navy-800 text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {p.shareInterests && (
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 uppercase mb-1">
                      Areas of Interest
                    </p>
                    <p className="text-xs text-slate-600">{p.interests.join(', ')}</p>
                  </div>
                )}

                <div className="pt-2">
                  {p.status === 'connected' ? (
                    <Button variant="secondary" size="sm" className="w-full" disabled>
                      Connected
                    </Button>
                  ) : p.status === 'pending_sent' ? (
                    <Button variant="outline" size="sm" className="w-full" disabled>
                      Request Sent
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full"
                      leftIcon={<UserPlus className="w-3.5 h-3.5" />}
                      onClick={() => handleConnect(p.id)}
                    >
                      Connect
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
