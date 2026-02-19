import { useState, useEffect } from 'react';
import { useGetFarmDetails, useSetFarmDetails } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

export default function FarmSettings() {
  const { data: farmDetails, isLoading } = useGetFarmDetails();
  const setFarmDetails = useSetFarmDetails();

  const [formData, setFormData] = useState({
    name: '',
    location: '',
    owner: '',
    mainCrops: '',
    livestockTypes: '',
  });

  useEffect(() => {
    if (farmDetails) {
      setFormData({
        name: farmDetails.name,
        location: farmDetails.location,
        owner: farmDetails.owner || '',
        mainCrops: farmDetails.mainCrops.join(', '),
        livestockTypes: farmDetails.livestockTypes.join(', '),
      });
    }
  }, [farmDetails]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.location) {
      toast.error('Please fill in farm name and location');
      return;
    }

    try {
      await setFarmDetails.mutateAsync({
        name: formData.name,
        location: formData.location,
        owner: formData.owner || undefined,
        established: farmDetails?.established || BigInt(Date.now() * 1000000),
        mainCrops: formData.mainCrops.split(',').map(c => c.trim()).filter(c => c.length > 0),
        livestockTypes: formData.livestockTypes.split(',').map(l => l.trim()).filter(l => l.length > 0),
      });
      
      toast.success('Farm details updated successfully!');
    } catch (error) {
      toast.error('Failed to update farm details');
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Farm Settings</h2>
        <p className="text-muted-foreground">Manage your farm information</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Farm Information</CardTitle>
          <CardDescription>
            Update your farm details and preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Farm Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Green Valley Dairy Farm"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={setFarmDetails.isPending}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  placeholder="e.g., Wisconsin, USA"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  disabled={setFarmDetails.isPending}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="owner">Owner Name</Label>
                <Input
                  id="owner"
                  placeholder="e.g., John Smith"
                  value={formData.owner}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  disabled={setFarmDetails.isPending}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mainCrops">Main Crops (comma-separated)</Label>
                <Input
                  id="mainCrops"
                  placeholder="e.g., Corn, Hay, Alfalfa"
                  value={formData.mainCrops}
                  onChange={(e) => setFormData({ ...formData, mainCrops: e.target.value })}
                  disabled={setFarmDetails.isPending}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="livestockTypes">Livestock Types (comma-separated)</Label>
                <Input
                  id="livestockTypes"
                  placeholder="e.g., Dairy Cattle, Chickens"
                  value={formData.livestockTypes}
                  onChange={(e) => setFormData({ ...formData, livestockTypes: e.target.value })}
                  disabled={setFarmDetails.isPending}
                />
              </div>

              <Button type="submit" disabled={setFarmDetails.isPending} className="w-full">
                {setFarmDetails.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>

      {farmDetails && (
        <Card>
          <CardHeader>
            <CardTitle>Farm Statistics</CardTitle>
            <CardDescription>
              Overview of your farm
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Established:</span>
                <span className="font-medium">
                  {new Date(Number(farmDetails.established) / 1000000).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Crop Types:</span>
                <span className="font-medium">{farmDetails.mainCrops.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Livestock Types:</span>
                <span className="font-medium">{farmDetails.livestockTypes.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
