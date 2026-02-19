import { useState } from 'react';
import { useGetAllCattle, useDeleteCattle } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Edit, Trash2, Tag } from 'lucide-react';
import { toast } from 'sonner';
import AddCattleDialog from './AddCattleDialog';
import EditCattleDialog from './EditCattleDialog';
import type { CattleDetails } from '../backend';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function CattleManagement() {
  const { data: cattle, isLoading } = useGetAllCattle();
  const deleteCattle = useDeleteCattle();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBreed, setFilterBreed] = useState<string>('all');
  const [filterHealth, setFilterHealth] = useState<string>('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingCattle, setEditingCattle] = useState<CattleDetails | null>(null);
  const [deletingCattle, setDeletingCattle] = useState<CattleDetails | null>(null);

  const handleDelete = async () => {
    if (!deletingCattle) return;

    try {
      await deleteCattle.mutateAsync(deletingCattle.id);
      toast.success('Cattle deleted successfully');
      setDeletingCattle(null);
    } catch (error) {
      toast.error('Failed to delete cattle');
      console.error(error);
    }
  };

  // Get unique breeds for filter
  const breeds = cattle ? Array.from(new Set(cattle.map(c => c.breed))) : [];

  // Filter cattle
  const filteredCattle = cattle?.filter(animal => {
    const matchesSearch = 
      animal.id.toString().includes(searchTerm) ||
      animal.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      animal.gender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      animal.earTagNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBreed = filterBreed === 'all' || animal.breed === filterBreed;
    const matchesHealth = filterHealth === 'all' || animal.healthStatus.toLowerCase() === filterHealth.toLowerCase();

    return matchesSearch && matchesBreed && matchesHealth;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold">Cattle Management</h2>
          <p className="text-muted-foreground">Manage your herd inventory</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} size="lg">
          <Plus className="mr-2 h-4 w-4" />
          Add Cattle
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search & Filter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID, ear tag, breed, or gender..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterBreed} onValueChange={setFilterBreed}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by breed" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Breeds</SelectItem>
                {breeds.map(breed => (
                  <SelectItem key={breed} value={breed}>{breed}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterHealth} onValueChange={setFilterHealth}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by health" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Health Status</SelectItem>
                <SelectItem value="healthy">Healthy</SelectItem>
                <SelectItem value="sick">Sick</SelectItem>
                <SelectItem value="recovering">Recovering</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Cattle List */}
      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredCattle && filteredCattle.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCattle.map((animal) => (
            <Card key={animal.id.toString()} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Tag className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-primary">{animal.earTagNumber}</span>
                    </div>
                    <CardTitle className="text-lg">ID: {animal.id.toString()}</CardTitle>
                    <CardDescription>{animal.breed}</CardDescription>
                  </div>
                  <Badge variant={animal.healthStatus.toLowerCase() === 'healthy' ? 'default' : 'destructive'}>
                    {animal.healthStatus}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Age:</span>
                    <span className="font-medium">{animal.age.toString()} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gender:</span>
                    <span className="font-medium">{animal.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Weight:</span>
                    <span className="font-medium">{animal.weight.toString()} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Origin:</span>
                    <span className="font-medium">{animal.origin}</span>
                  </div>
                  {animal.bodyConditionScore && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Body Score:</span>
                      <span className="font-medium">{animal.bodyConditionScore.toString()}/5</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setEditingCattle(animal)}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="flex-1"
                    onClick={() => setDeletingCattle(animal)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <img 
              src="/assets/generated/cow-icon-transparent.dim_64x64.png" 
              alt="No cattle" 
              className="h-16 w-16 mb-4 opacity-50"
            />
            <p className="text-lg font-medium mb-2">No cattle found</p>
            <p className="text-sm text-muted-foreground mb-4">
              {searchTerm || filterBreed !== 'all' || filterHealth !== 'all'
                ? 'Try adjusting your filters'
                : 'Get started by adding your first cattle'}
            </p>
            {!searchTerm && filterBreed === 'all' && filterHealth === 'all' && (
              <Button onClick={() => setShowAddDialog(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Cattle
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Dialogs */}
      <AddCattleDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
      {editingCattle && (
        <EditCattleDialog
          cattle={editingCattle}
          open={!!editingCattle}
          onOpenChange={(open) => !open && setEditingCattle(null)}
        />
      )}
      <AlertDialog open={!!deletingCattle} onOpenChange={(open) => !open && setDeletingCattle(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete cattle with ear tag {deletingCattle?.earTagNumber} (ID {deletingCattle?.id.toString()}). This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
