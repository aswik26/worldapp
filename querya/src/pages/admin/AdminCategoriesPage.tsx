import { useState, type FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button, Card, CardContent, Badge, Input, Modal } from '../../components/ui';
import { SERVICE_CATEGORIES } from '../../data/mockLandingData';

interface CategoryRow {
  id: string;
  name: string;
  description: string;
  questionCount: number;
}

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CategoryRow[]>(
    SERVICE_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      description: c.description,
      questionCount: c.questionCount,
    }))
  );
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<CategoryRow | null>(null);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCategories((prev) => [
      ...prev,
      {
        id: `cat-${Date.now()}`,
        name: newName.trim(),
        description: newDesc.trim() || 'Government service category.',
        questionCount: 0,
      },
    ]);
    setNewName('');
    setNewDesc('');
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="navy" className="mb-2">Service Taxonomy</Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Category Management</h1>
      </div>

      <Card>
        <CardContent className="p-5">
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input
              placeholder="New category name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
            />
            <Input
              placeholder="Short description"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
            <Button type="submit" variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
              Add Category
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <Card key={cat.id}>
            <CardContent className="p-5 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold text-navy-900">{cat.name}</h2>
                  <Badge variant="default">{cat.questionCount} questions</Badge>
                </div>
                <p className="text-xs text-slate-600 mt-1">{cat.description}</p>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="text-red-600 hover:bg-red-50"
                onClick={() => setDeleteTarget(cat)}
                aria-label={`Delete ${cat.name}`}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Category?"
        description={`Remove "${deleteTarget?.name}" from service categories?`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={confirmDelete}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Questions in this category should be reassigned before deletion.
        </p>
      </Modal>
    </div>
  );
}
