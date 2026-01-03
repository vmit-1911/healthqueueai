'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { WaitTime } from '@/lib/types';
import { useEffect, useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { Users } from 'lucide-react';

type WaitTimeCardsProps = {
  initialWaitTimes: (Omit<WaitTime, 'icon'> & { icon: string })[];
};

export function WaitTimeCards({ initialWaitTimes }: WaitTimeCardsProps) {
  const [waitTimes, setWaitTimes] = useState(initialWaitTimes);

  useEffect(() => {
    const interval = setInterval(() => {
      setWaitTimes((prevTimes) =>
        prevTimes.map((item) => ({
          ...item,
          time: Math.max(
            5,
            item.time + Math.floor(Math.random() * 7) - 3
          ), // Fluctuate time
          patients: Math.max(
            3,
            item.patients + Math.floor(Math.random() * 3) - 1
          ),
        }))
      );
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const getConfidenceClass = (confidence: WaitTime['confidence']) => {
    switch (confidence) {
      case 'High':
        return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
      case 'Low':
        return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
    }
  };

  return (
    <>
      {waitTimes.map((item) => {
        const Icon = (LucideIcons as any)[item.icon] || LucideIcons.HeartPulse;
        return (
          <Card key={item.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {item.department} Wait Time
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-headline">
                ~{item.time}
                <span className="text-2xl font-sans text-muted-foreground">min</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                <div className="flex items-center gap-2">
                  <span>Confidence:</span>
                  <Badge
                    variant="outline"
                    className={getConfidenceClass(item.confidence)}
                  >
                    {item.confidence}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>{item.patients} waiting</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </>
  );
}
