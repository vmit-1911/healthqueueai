'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { Resource } from '@/lib/types';
import { AlertCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

type ResourceForecastProps = {
  initialResources: (Omit<Resource, 'icon'> & { icon: string })[];
};

export function ResourceForecast({ initialResources }: ResourceForecastProps) {
  const getProgressColor = (status: Resource['status']) => {
    if (status === 'Critical') return 'bg-red-500';
    if (status === 'Low') return 'bg-yellow-500';
    return 'bg-primary';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resource Availability</CardTitle>
        <CardDescription>Forecast for key hospital resources.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {initialResources.map((resource) => {
          const Icon = (LucideIcons as any)[resource.icon] || Skeleton;
          return (
            <div key={resource.id} className="grid gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-sm">{resource.name}</span>
                </div>
                <span className="text-sm font-semibold">{resource.availability}%</span>
              </div>
              <Progress
                value={resource.availability}
                className="h-2"
                indicatorClassName={getProgressColor(resource.status)}
              />
              {resource.status !== 'Sufficient' && (
                <Alert variant={resource.status === 'Critical' ? 'destructive' : 'default'} className="mt-2 border-yellow-500/50 text-yellow-900 dark:border-yellow-500/50 dark:text-yellow-300 [&>svg]:text-yellow-600 dark:[&>svg]:text-yellow-400">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-xs">
                    {resource.status} availability. Monitor closely.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  );
}
