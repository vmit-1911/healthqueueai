'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Clock, ThumbsUp } from 'lucide-react';
import { useState, useTransition } from 'react';
import { getBestTimeSuggestion } from '@/app/actions';
import { Skeleton } from '../ui/skeleton';

const departments = [
  { value: 'OPD', label: 'OPD' },
  { value: 'Diagnostics', label: 'Diagnostics' },
  { value: 'Emergency', label: 'Emergency' },
  { value: 'Orthopedics', label: 'Orthopedics' },
];

const days = [
    { value: 'Monday', label: 'Monday' },
    { value: 'Tuesday', label: 'Tuesday' },
    { value: 'Wednesday', label: 'Wednesday' },
    { value: 'Thursday', label: 'Thursday' },
    { value: 'Friday', label: 'Friday' },
    { value: 'Saturday', label: 'Saturday' },
    { value: 'Sunday', label: 'Sunday' },
]

export function BestTimeToVisit() {
  const [department, setDepartment] = useState('OPD');
  const [day, setDay] = useState('Monday');
  const [suggestion, setSuggestion] = useState<{ time: string; reason: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSuggestion = () => {
    startTransition(async () => {
        setSuggestion(null);
        const result = await getBestTimeSuggestion({ department, dayOfWeek: day, urgency: 'routine'});
        setSuggestion({ time: result.suggestedTimeSlot, reason: result.reason });
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Best Time to Visit</CardTitle>
        <CardDescription>
          Find the least crowded time slot for your visit.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger>
              <SelectValue placeholder="Select Department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((d) => (
                <SelectItem key={d.value} value={d.value}>
                  {d.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={day} onValueChange={setDay}>
            <SelectTrigger>
              <SelectValue placeholder="Select Day" />
            </SelectTrigger>
            <SelectContent>
              {days.map((d) => (
                <SelectItem key={d.value} value={d.value}>
                  {d.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleSuggestion} disabled={isPending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            <Clock className="mr-2 h-4 w-4" />
            {isPending ? 'Finding best time...' : 'Get Suggestion'}
        </Button>
        {isPending && <Skeleton className="h-20 w-full" />}
        {suggestion && (
            <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                <div className="flex items-start gap-3">
                    <div className="bg-primary rounded-full p-2 text-primary-foreground">
                        <ThumbsUp className="h-5 w-5"/>
                    </div>
                    <div>
                        <p className="font-bold text-lg text-primary">{suggestion.time}</p>
                        <p className="text-sm text-primary/80">{suggestion.reason}</p>
                    </div>
                </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
