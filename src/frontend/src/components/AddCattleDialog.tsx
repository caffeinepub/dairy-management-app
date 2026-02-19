import { useState } from 'react';
import { useAddCattle, useGetAllCattle } from '../hooks/useQueries';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface AddCattleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AddCattleDialog({ open, onOpenChange }: AddCattleDialogProps) {
  const addCattle = useAddCattle();
  const { data: existingCattle } = useGetAllCattle();
  
  const [formData, setFormData] = useState({
    breed: '',
    age: '',
    weight: '',
    gender: '',
    healthStatus: 'Healthy',
    origin: '',
    identificationMethod: 'Tag',
    bodyConditionScore: '',
    earTagNumber: '',
  });

  const generateNextId = (): bigint => {
    if (!existingCattle || existingCattle.length === 0) {
      return BigInt(1);
    }
    const maxId = existingCattle.reduce((max, cattle) => 
      cattle.id > max ? cattle.id : max, BigInt(0)
    );
    return maxId + BigInt(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.breed || !formData.age || !formData.weight || !formData.gender || !formData.origin || !formData.earTagNumber) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Check for duplicate ear tag numbers
    if (existingCattle?.some(cattle => cattle.earTagNumber === formData.earTagNumber)) {
      toast.error('Ear Tag Number must be unique');
      return;
    }

    try {
      const nextId = generateNextId();
      await addCattle.mutateAsync({
        id: nextId,
        breed: formData.breed,
        age: BigInt(formData.age),
        weight: BigInt(formData.weight),
        gender: formData.gender,
        healthStatus: formData.healthStatus,
        origin: formData.origin,
        identificationMethod: formData.identificationMethod,
        acquisitionDate: BigInt(Date.now() * 1000000),
        bodyConditionScore: formData.bodyConditionScore ? BigInt(formData.bodyConditionScore) : undefined,
        earTagNumber: formData.earTagNumber,
      });
      
      toast.success('Cattle added successfully!');
      onOpenChange(false);
      setFormData({
        breed: '',
        age: '',
        weight: '',
        gender: '',
        healthStatus: 'Healthy',
        origin: '',
        identificationMethod: 'Tag',
        bodyConditionScore: '',
        earTagNumber: '',
      });
    } catch (error: any) {
      if (error?.message?.includes('Ear Tag Number must be unique')) {
        toast.error('Ear Tag Number must be unique');
      } else {
        toast.error('Failed to add cattle');
      }
      console.error(error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Cattle</DialogTitle>
          <DialogDescription>
            Enter the details of the new cattle to add to your herd.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="earTagNumber">Ear Tag Number *</Label>
            <Input
              id="earTagNumber"
              placeholder="e.g., ET-001, A123"
              value={formData.earTagNumber}
              onChange={(e) => setFormData({ ...formData, earTagNumber: e.target.value })}
              disabled={addCattle.isPending}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="breed">Breed *</Label>
              <Input
                id="breed"
                placeholder="e.g., Holstein"
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                disabled={addCattle.isPending}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age (years) *</Label>
              <Input
                id="age"
                type="number"
                min="0"
                placeholder="e.g., 3"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                disabled={addCattle.isPending}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg) *</Label>
              <Input
                id="weight"
                type="number"
                min="0"
                placeholder="e.g., 600"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                disabled={addCattle.isPending}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => setFormData({ ...formData, gender: value })}
                disabled={addCattle.isPending}
              >
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Male">Male</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="healthStatus">Health Status *</Label>
              <Select
                value={formData.healthStatus}
                onValueChange={(value) => setFormData({ ...formData, healthStatus: value })}
                disabled={addCattle.isPending}
              >
                <SelectTrigger id="healthStatus">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Healthy">Healthy</SelectItem>
                  <SelectItem value="Sick">Sick</SelectItem>
                  <SelectItem value="Recovering">Recovering</SelectItem>
                  <SelectItem value="Under Treatment">Under Treatment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bodyConditionScore">Body Condition Score (1-5)</Label>
              <Input
                id="bodyConditionScore"
                type="number"
                min="1"
                max="5"
                placeholder="Optional"
                value={formData.bodyConditionScore}
                onChange={(e) => setFormData({ ...formData, bodyConditionScore: e.target.value })}
                disabled={addCattle.isPending}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="origin">Origin *</Label>
            <Input
              id="origin"
              placeholder="e.g., Local Farm, Imported"
              value={formData.origin}
              onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
              disabled={addCattle.isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="identificationMethod">Identification Method *</Label>
            <Select
              value={formData.identificationMethod}
              onValueChange={(value) => setFormData({ ...formData, identificationMethod: value })}
              disabled={addCattle.isPending}
            >
              <SelectTrigger id="identificationMethod">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Tag">Ear Tag</SelectItem>
                <SelectItem value="RFID">RFID Chip</SelectItem>
                <SelectItem value="Tattoo">Tattoo</SelectItem>
                <SelectItem value="Brand">Brand</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
              disabled={addCattle.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={addCattle.isPending}>
              {addCattle.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                'Add Cattle'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
