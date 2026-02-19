import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DashboardOverview from '../components/DashboardOverview';
import CattleManagement from '../components/CattleManagement';
import FarmSettings from '../components/FarmSettings';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, Beef, Settings, Activity, Calendar, Milk, Heart } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950 dark:via-teal-950 dark:to-cyan-950">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 mb-8 h-auto">
            <TabsTrigger value="dashboard" className="flex items-center gap-2 py-3">
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="cattle" className="flex items-center gap-2 py-3">
              <Beef className="h-4 w-4" />
              <span className="hidden sm:inline">Cattle</span>
            </TabsTrigger>
            <TabsTrigger value="health" className="flex items-center gap-2 py-3">
              <Activity className="h-4 w-4" />
              <span className="hidden sm:inline">Health</span>
            </TabsTrigger>
            <TabsTrigger value="diet" className="flex items-center gap-2 py-3">
              <img src="/assets/generated/feed-bucket.dim_300x300.jpg" alt="" className="h-4 w-4 rounded" />
              <span className="hidden sm:inline">Diet</span>
            </TabsTrigger>
            <TabsTrigger value="checkups" className="flex items-center gap-2 py-3">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Checkups</span>
            </TabsTrigger>
            <TabsTrigger value="production" className="flex items-center gap-2 py-3">
              <Milk className="h-4 w-4" />
              <span className="hidden sm:inline">Production</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2 py-3">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <DashboardOverview />
          </TabsContent>

          <TabsContent value="cattle">
            <CattleManagement />
          </TabsContent>

          <TabsContent value="health">
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border text-center">
              <Activity className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-2">Health Tracking</h2>
              <p className="text-muted-foreground mb-4">
                This feature is coming soon. Track vaccinations, illnesses, and treatments for your herd.
              </p>
              <div className="inline-block bg-muted px-4 py-2 rounded-lg text-sm">
                Backend implementation pending
              </div>
            </div>
          </TabsContent>

          <TabsContent value="diet">
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border text-center">
              <img 
                src="/assets/generated/feed-bucket.dim_300x300.jpg" 
                alt="Diet Planning" 
                className="h-24 w-24 mx-auto mb-4 rounded-lg object-cover"
              />
              <h2 className="text-2xl font-bold mb-2">Diet Planning</h2>
              <p className="text-muted-foreground mb-4">
                This feature is coming soon. Create and manage nutrition plans for optimal cattle health.
              </p>
              <div className="inline-block bg-muted px-4 py-2 rounded-lg text-sm">
                Backend implementation pending
              </div>
            </div>
          </TabsContent>

          <TabsContent value="checkups">
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border text-center">
              <Calendar className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-2">Routine Checkups</h2>
              <p className="text-muted-foreground mb-4">
                This feature is coming soon. Schedule and track veterinary checkups for your animals.
              </p>
              <div className="inline-block bg-muted px-4 py-2 rounded-lg text-sm">
                Backend implementation pending
              </div>
            </div>
          </TabsContent>

          <TabsContent value="production">
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border text-center">
              <Milk className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-2">Milk Production Tracking</h2>
              <p className="text-muted-foreground mb-4">
                This feature is coming soon. Log daily milk yields and view production analytics.
              </p>
              <div className="inline-block bg-muted px-4 py-2 rounded-lg text-sm">
                Backend implementation pending
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <FarmSettings />
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}
