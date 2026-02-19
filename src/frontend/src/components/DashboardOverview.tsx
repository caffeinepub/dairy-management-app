import { useGetAllCattle, useGetFarmDetails } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Beef, TrendingUp, Activity, AlertCircle } from 'lucide-react';

export default function DashboardOverview() {
  const { data: cattle, isLoading: cattleLoading } = useGetAllCattle();
  const { data: farmDetails, isLoading: farmLoading } = useGetFarmDetails();

  const totalCattle = cattle?.length || 0;
  const healthyCattle = cattle?.filter(c => c.healthStatus.toLowerCase() === 'healthy').length || 0;
  const avgAge = cattle && cattle.length > 0 
    ? Math.round(cattle.reduce((sum, c) => sum + Number(c.age), 0) / cattle.length)
    : 0;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
        <h2 className="text-3xl font-bold mb-2">
          {farmDetails?.name || 'Your Dairy Farm'}
        </h2>
        <p className="text-muted-foreground">
          {farmDetails?.location || 'Manage your dairy operations efficiently'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cattle</CardTitle>
            <Beef className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {cattleLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <>
                <div className="text-2xl font-bold">{totalCattle}</div>
                <p className="text-xs text-muted-foreground">
                  Active animals in herd
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Healthy Cattle</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {cattleLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <>
                <div className="text-2xl font-bold">{healthyCattle}</div>
                <p className="text-xs text-muted-foreground">
                  {totalCattle > 0 ? `${Math.round((healthyCattle / totalCattle) * 100)}%` : '0%'} of total herd
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Age</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {cattleLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <>
                <div className="text-2xl font-bold">{avgAge}</div>
                <p className="text-xs text-muted-foreground">
                  Years across herd
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alerts</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">
              No pending alerts
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Feature Overview */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <img 
              src="/assets/generated/health-tracking-icon.dim_200x200.jpg" 
              alt="Health Tracking" 
              className="h-12 w-12 rounded-lg mb-2"
            />
            <CardTitle>Health Tracking</CardTitle>
            <CardDescription>
              Monitor vaccinations and treatments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Coming soon - Track complete health records for each animal
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <img 
              src="/assets/generated/milk-production.dim_400x300.jpg" 
              alt="Milk Production" 
              className="h-12 w-12 rounded-lg mb-2 object-cover"
            />
            <CardTitle>Production Analytics</CardTitle>
            <CardDescription>
              Track daily milk yields
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Coming soon - View production trends and analytics
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <img 
              src="/assets/generated/checkup-calendar.dim_300x300.jpg" 
              alt="Checkup Calendar" 
              className="h-12 w-12 rounded-lg mb-2 object-cover"
            />
            <CardTitle>Scheduled Checkups</CardTitle>
            <CardDescription>
              Manage veterinary appointments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Coming soon - Schedule and track routine checkups
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      {cattle && cattle.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Additions</CardTitle>
            <CardDescription>Latest cattle added to your herd</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cattle.slice(0, 5).map((animal) => (
                <div key={animal.id.toString()} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">ID: {animal.id.toString()}</p>
                    <p className="text-sm text-muted-foreground">
                      {animal.breed} • {animal.age.toString()} years • {animal.gender}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      animal.healthStatus.toLowerCase() === 'healthy' 
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                    }`}>
                      {animal.healthStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
