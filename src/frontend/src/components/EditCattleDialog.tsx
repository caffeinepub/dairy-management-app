import { useState, useEffect } from 'react';
import { useUpdateCattle, useGetAllCattle } from '../hooks/useQueries';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { CattleDetails } from '../backend';

interface EditCattleDialogProps {
  cattle: CattleDetails;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EditCattleDialog({ cattle, open, onOpenChange }: EditCattleDialogProps) {
  const updateCattle = useUpdateCattle();
  const { data: existingCattle } = useGetAllCattle();
  
  const [formData, setFormData] = useState({
    breed: cattle.breed,
    age: cattle.age.toString(),
    weight: cattle.weight.toString(),
    gender: cattle.gender,
    healthStatus: cattle.healthStatus,
    origin: cattle.origin,
    identificationMethod: cattle.identificationMethod,
    bodyConditionScore: cattle.bodyConditionScore?.toString() || '',
    earTagNumber: cattle.earTagNumber,
  });

  useEffect(() => {
    setFormData({
      breed: cattle.breed,
      age: cattle.age.toString(),
      weight: cattle.weight.toString(),
      gender: cattle.gender,
      healthStatus: cattle.healthStatus,
      origin: cattle.origin,
      identificationMethod: cattle.identificationMethod,
      bodyConditionScore: cattle.bodyConditionScore?.toString() || '',
      earTagNumber: cattle.earTagNumber,
    });
  }, [cattle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.breed || !formData.age || !formData.weight || !formData.gender || !formData.origin || !formData.earTagNumber) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Check for duplicate ear tag numbers (excluding current cattle)
    if (existingCattle?.some(c => c.earTagNumber === formData.earTagNumber && c.id !== cattle.id)) {
      toast.error('Ear Tag Number must be unique');
      return;
    }

    try {
      await updateCattle.mutateAsync({
        id: cattle.id,
        breed: formData.breed,
        age: BigInt(formData.age),
        weight: BigInt(formData.weight),
        gender: formData.gender,
        healthStatus: formData.healthStatus,
        origin: formData.origin,
        identificationMethod: formData.identificationMethod,
        acquisitionDate: cattle.acquisitionDate,
        bodyConditionScore: formData.bodyConditionScore ? BigInt(formData.bodyConditionScore) : undefined,
        earTagNumber: formData.earTagNumber,
      });
      
      toast.success('Cattle updated successfully!');
      onOpenChange(false);
    } catch (error: any) {
      if (error?.message?.includes('Ear Tag Number must be unique')) {
        toast.error('Ear Tag Number must be unique');
      } else {
        toast.error('Failed to update cattle');
      }
      console.error(error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Cattle - ID: {cattle.id.toString()}</DialogTitle>
          <DialogDescription>
            Update the details of this cattle.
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
              disabled={updateCattle.isPending}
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
                disabled={updateCattle.isPending}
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
                disabled={updateCattle.isPending}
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
                disabled={updateCattle.isPending}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => setFormData({ ...formData, gender: value })}
                disabled={updateCattle.isPending}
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
                disabled={updateCattle.isPending}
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
                disabled={updateCattle.isPending}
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
              disabled={updateCattle.isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="identificationMethod">Identification Method *</Label>
            <Select
              value={formData.identificationMethod}
              onValueChange={(value) => setFormData({ ...formData, identificationMethod: value })}
              disabled={updateCattle.isPending}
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
              disabled={updateCattle.isPending}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={updateCattle.isPending}>
              {updateCattle.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update Cattle'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
