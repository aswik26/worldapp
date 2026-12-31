import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Camera,
  Save,
  CheckCircle2,
  Lock,
  MessageSquare,
  HelpCircle,
  Users,
} from 'lucide-react';
import { Button, Card, CardContent, Input, Textarea, Badge } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { getRoleLabel } from '../../utils/permissions';

export function ProfilePage() {
  const { user, role } = useAuth();

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [fullName, setFullName] = useState(
    user?.user_metadata?.full_name || 'Citizen User'
  );
  const [email, setEmail] = useState(user?.email || 'citizen@example.com');
  const [phone, setPhone] = useState(user?.user_metadata?.phone || '+1 (555) 234-5678');
  const [location, setLocation] = useState('New Delhi, India');
  const [bio, setBio] = useState(
    'Active community member interested in education scholarships and civic documentation.'
  );
  const [interests, setInterests] = useState('Education, Identity Documents, Healthcare');
  const [skills, setSkills] = useState('Document Verification, Form Guidance');

  const [showLocation, setShowLocation] = useState(true);
  const [showInterests, setShowInterests] = useState(true);
  const [allowConnections, setAllowConnections] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <Badge variant="primary" className="mb-2">Account Settings</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Profile Management</h1>
        <p className="text-sm text-slate-600 mt-1">
          Manage your personal details, expertise, activity, and privacy preferences.
        </p>
      </div>

      {/* Activity Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-50 text-royal-600 flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-bold text-navy-900">12</p>
              <p className="text-xs text-slate-500">Submitted Questions</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-royal-50 text-royal-600 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-bold text-navy-900">8</p>
              <p className="text-xs text-slate-500">Answers Posted</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-bold text-navy-900">5</p>
              <p className="text-xs text-slate-500">Connections</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Form */}
      <Card>
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSave} className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-navy-800 to-royal-600 text-white font-bold text-xl flex items-center justify-center overflow-hidden shrink-0">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  fullName.charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-navy-900">{fullName}</span>
                  {role && <Badge variant="primary">{getRoleLabel(role)}</Badge>}
                </div>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-600 hover:text-royal-700 cursor-pointer">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Change Profile Picture</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input
                label="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <Textarea
              label="Short Biography"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Areas of Interest"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                helperText="Comma-separated categories"
              />
              <Input
                label="Skills & Expertise"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                helperText="Comma-separated skills"
              />
            </div>

            {/* Privacy Settings */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                <Lock className="w-4 h-4 text-royal-600" />
                <span>Privacy Settings</span>
              </div>
              <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-700">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showLocation}
                    onChange={(e) => setShowLocation(e.target.checked)}
                    className="rounded border-slate-300 text-royal-600"
                  />
                  <span>Display my location on profile</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showInterests}
                    onChange={(e) => setShowInterests(e.target.checked)}
                    className="rounded border-slate-300 text-royal-600"
                  />
                  <span>Display areas of interest</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowConnections}
                    onChange={(e) => setAllowConnections(e.target.checked)}
                    className="rounded border-slate-300 text-royal-600"
                  />
                  <span>Allow connection requests</span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              {saved ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" /> Profile saved!
                </span>
              ) : (
                <span />
              )}
              <Button type="submit" variant="primary" leftIcon={<Save className="w-4 h-4" />}>
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
