import { useState, type FormEvent, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  MapPin,
  Tag,
  Upload,
  X,
  Send,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  Input,
  Textarea,
  Badge,
} from '../../components/ui';
import { SERVICE_CATEGORIES } from '../../data/mockLandingData';
import { useAuth } from '../../contexts/AuthContext';
import { submitQuestion } from '../../services/questionService';
import { validateFileUpload, sanitizeInput } from '../../utils/validation';

export function PostQuestionPage() {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files);
    for (const file of selected) {
      const validationError = validateFileUpload(file);
      if (validationError) {
        setError(validationError);
        return;
      }
    }
    setError('');
    setFiles((prev) => [...prev, ...selected].slice(0, 5));
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (title.trim().length < 10) {
      setError('Question title must be at least 10 characters long.');
      return;
    }

    if (description.trim().length < 20) {
      setError('Please provide a detailed description (at least 20 characters).');
      return;
    }

    if (!category) {
      setError('Please select a government service category.');
      return;
    }

    if (!location.trim()) {
      setError('Please enter the relevant location (city, state, or region).');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    setIsLoading(true);
    try {
      const result = await submitQuestion({
        title: sanitizeInput(title),
        description: sanitizeInput(description),
        category,
        location: sanitizeInput(location),
        tags,
        files,
        userId: user?.id,
      });
      setSubmittedId(result.id);
    } catch {
      setError('Failed to submit your question. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Badge variant="primary" className="mb-2">Ask the Community</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Post a Question</h1>
          <p className="text-sm text-slate-600 mt-1">
            Submit a government service question to get simplified guidance from experts.
          </p>
        </div>
        <Link to="/dashboard">
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Dashboard
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          {submittedId ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-navy-900">Question Submitted!</h2>
              <p className="text-sm text-slate-600">
                Your question (<span className="font-mono text-navy-800">{submittedId}</span>) has
                been submitted with status <strong>Submitted</strong>.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSubmittedId(null);
                    setTitle('');
                    setDescription('');
                    setCategory('');
                    setLocation('');
                    setTagsInput('');
                    setFiles([]);
                  }}
                >
                  Ask Another Question
                </Button>
                <Link to="/dashboard">
                  <Button variant="primary">Go to Dashboard</Button>
                </Link>
              </div>
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  label="Question Title"
                  placeholder="e.g., What documents are required for passport address renewal?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  leftIcon={<FileText className="w-4 h-4" />}
                  required
                />

                <Textarea
                  label="Detailed Description"
                  rows={5}
                  placeholder="Describe your situation, what you have already tried, and what specific information you need..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="category"
                      className="block text-sm font-medium text-navy-900 mb-1.5"
                    >
                      Government Service Category
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-royal-500/20 focus:border-royal-600"
                      required
                    >
                      <option value="">Select a category...</option>
                      {SERVICE_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Input
                    label="Relevant Location"
                    placeholder="City, State, or District"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    leftIcon={<MapPin className="w-4 h-4" />}
                    required
                  />
                </div>

                <Input
                  label="Optional Tags"
                  placeholder="e.g., passport, address-proof, renewal (comma-separated)"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  leftIcon={<Tag className="w-4 h-4" />}
                  helperText="Separate multiple tags with commas."
                />

                <div>
                  <label className="block text-sm font-medium text-navy-900 mb-1.5">
                    Attach Supporting Documents or Images (Optional)
                  </label>
                  <label className="flex flex-col items-center justify-center w-full p-5 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100/70 cursor-pointer transition-colors">
                    <Upload className="w-5 h-5 text-royal-600 mb-1.5" />
                    <span className="text-sm font-medium text-navy-900">
                      Click to upload files
                    </span>
                    <span className="text-xs text-slate-500 mt-0.5">
                      PDF, PNG, JPG up to 5 files
                    </span>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  {files.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {files.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-100 text-xs text-slate-700"
                        >
                          <span className="truncate">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            className="p-1 text-slate-400 hover:text-red-600"
                            aria-label="Remove file"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isLoading}
                  leftIcon={<Send className="w-4 h-4" />}
                  className="w-full"
                >
                  Submit Question
                </Button>
              </form>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
