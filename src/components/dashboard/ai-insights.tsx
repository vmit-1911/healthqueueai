'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getSimpleExplanation } from '@/app/actions';
import { useEffect, useState, useTransition } from 'react';
import { Wand2 } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

type AiInsightsProps = {
  dataSummary: string;
  initialLang: string;
};

export function AiInsights({ dataSummary, initialLang }: AiInsightsProps) {
  const [insight, setInsight] = useState('');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      try {
        const result = await getSimpleExplanation({
          dataSummary,
          language: initialLang,
        });
        setInsight(result.simpleExplanation);
      } catch (error) {
        setInsight('Could not load AI insight. Please try again later.');
      }
    });
  }, [dataSummary, initialLang]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <Wand2 className="h-5 w-5 text-primary" />
        <div className="grid">
          <CardTitle>AI-Powered Insights</CardTitle>
          <CardDescription>Complex data explained simply.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {isPending ? (
            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        ) : (
            <p className="text-sm text-muted-foreground">{insight}</p>
        )}
      </CardContent>
    </Card>
  );
}
