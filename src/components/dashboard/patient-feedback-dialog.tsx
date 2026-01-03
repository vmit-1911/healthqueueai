'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState, useTransition } from 'react';
import { submitPatientFeedback } from '@/app/actions';
import { Checkbox } from '../ui/checkbox';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

const categories = [
  'Inaccurate Data',
  'Irrelevant Suggestion',
  'Slow Response',
  'Great Insight',
];

export function PatientFeedbackDialog({ isOpen, onOpenChange }: { isOpen: boolean, onOpenChange: (open: boolean) => void }) {
  const [rating, setRating] = useState<'up' | 'down' | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [feedback, setFeedback] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleSubmit = () => {
    if (!rating) {
        toast({
            variant: 'destructive',
            title: 'Incomplete Feedback',
            description: 'Please provide a rating (thumbs up or down).',
        });
        return;
    }

    startTransition(async () => {
      try {
        await submitPatientFeedback({
          predictedWaitTime: 30, // Example predicted time
          actualWaitTime: rating === 'up' ? 25 : 45, // Example actual time based on rating
          patientFeedback: `Rating: ${rating}. Categories: ${selectedCategories.join(', ')}. Comments: ${feedback}`,
        });
        toast({
          title: 'Feedback Submitted',
          description:
            "Thank you! We'll use your feedback to improve our predictions.",
        });
        onOpenChange(false);
        setRating(null);
        setSelectedCategories([]);
        setFeedback('');
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to submit feedback. Please try again.',
        });
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Provide Feedback</DialogTitle>
          <DialogDescription>
            Help us improve. How accurate was the AI&apos;s recent performance?
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Quick Rating</Label>
            <div className="col-span-3 flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className={cn(
                  'h-12 w-12',
                  rating === 'up' &&
                    'bg-green-100 border-green-300 text-green-600'
                )}
                onClick={() => setRating('up')}
              >
                <ThumbsUp />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className={cn(
                  'h-12 w-12',
                  rating === 'down' &&
                    'bg-red-100 border-red-300 text-red-600'
                )}
                onClick={() => setRating('down')}
              >
                <ThumbsDown />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label className="text-right pt-1">Category</Label>
            <div className="col-span-3 flex flex-wrap gap-2">
                {categories.map(category => (
                    <Badge
                        key={category}
                        variant={selectedCategories.includes(category) ? 'default' : 'secondary'}
                        onClick={() => handleCategoryToggle(category)}
                        className="cursor-pointer"
                    >
                        {category}
                    </Badge>
                ))}
            </div>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="feedback" className="text-right pt-2">
              Details
            </Label>
            <Textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="col-span-3"
              placeholder="Tell us more about what worked or what didn't..."
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
             <Label className="text-right">Data</Label>
            <div className="col-span-3 flex items-center space-x-2">
              <Checkbox id="include-data" />
              <Label htmlFor="include-data" className="text-sm font-normal">
                Include a screenshot/log of my current view.
              </Label>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={isPending}>
            {isPending ? 'Submitting...' : 'Submit Feedback'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
