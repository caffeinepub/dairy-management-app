import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();

  const isLoggingIn = loginStatus === 'logging-in';

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950 dark:via-teal-950 dark:to-cyan-950">
      <div className="container mx-auto px-4 py-8">
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center">
          <div className="w-full max-w-5xl">
            {/* Hero Section */}
            <div className="mb-12 text-center">
              <div className="mb-6 flex justify-center">
                <img 
                  src="/assets/generated/cow-icon-transparent.dim_64x64.png" 
                  alt="Dairy Farm" 
                  className="h-20 w-20"
                />
              </div>
              <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground">
                Dairy Management App
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive farm management solution for modern dairy operations
              </p>
            </div>

            {/* Hero Image */}
            <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/assets/generated/dairy-farm-hero.dim_1200x600.jpg" 
                alt="Dairy Farm" 
                className="w-full h-auto"
              />
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
                <div className="mb-4 flex justify-center">
                  <img 
                    src="/assets/generated/health-tracking-icon.dim_200x200.jpg" 
                    alt="Health Tracking" 
                    className="h-16 w-16 rounded-lg"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-center">Health Tracking</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Monitor vaccinations, treatments, and overall herd health
                </p>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
                <div className="mb-4 flex justify-center">
                  <img 
                    src="/assets/generated/milk-production.dim_400x300.jpg" 
                    alt="Milk Production" 
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-center">Production Analytics</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Track daily yields and analyze production trends
                </p>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-lg border border-border">
                <div className="mb-4 flex justify-center">
                  <img 
                    src="/assets/generated/feed-bucket.dim_300x300.jpg" 
                    alt="Diet Planning" 
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-center">Diet Planning</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Create and manage nutrition plans for optimal health
                </p>
              </div>
            </div>

            {/* Login Button */}
            <div className="text-center">
              <Button 
                onClick={login}
                disabled={isLoggingIn}
                size="lg"
                className="px-12 py-6 text-lg font-semibold shadow-xl"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  'Login to Get Started'
                )}
              </Button>
              <p className="mt-4 text-sm text-muted-foreground">
                Secure authentication powered by Internet Identity
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
