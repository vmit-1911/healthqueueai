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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useState, useTransition } from 'react';
import { createSmartAlert } from '@/app/actions';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Switch } from '../ui/switch';

const departments = [
  { value: 'OPD', label: 'OPD' },
  { value: 'Diagnostics', label: 'Diagnostics' },
  { value: 'Emergency', label: 'Emergency' },
  { value: 'Orthopedics', label: 'Orthopedics' },
];

export function SmartAlertsDialog({ isOpen, onOpenChange }: { isOpen: boolean, onOpenChange: (open: boolean) => void }) {
  const [department, setDepartment] = useState('OPD');
  const [threshold, setThreshold] = useState('30');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = () => {
    const thresholdMinutes = parseInt(threshold, 10);
    if (isNaN(thresholdMinutes) || thresholdMinutes <= 0) {
      toast({
        variant: 'destructive',
        title: 'Invalid Input',
        description: 'Please enter a valid number for the threshold.',
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await createSmartAlert({
          department,
          thresholdMinutes,
        });
        toast({
          title: `Alert Set: ${result.alertSeverity} Severity`,
          description: result.alertMessage,
        });
        onOpenChange(false);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to set alert. Please try again.',
        });
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Set Smart Alert</DialogTitle>
          <DialogDescription>
            Configure your AI notifications. What specific changes or milestones
            should I monitor for you?
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="department" className="text-right">
              Trigger
            </Label>
            <div className="col-span-3 grid grid-cols-2 gap-2">
              <Select value={department} onValueChange={setDepartment}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((d) => (
                    <SelectItem key={d.value} value={d.value}>
                      {d.label} Wait Time
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                id="threshold"
                type="number"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                placeholder="Exceeds (min)"
              />
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Delivery</Label>
            <div className="col-span-3 flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="email" />
                <Label htmlFor="email" className="font-normal">
                  Email
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="push" defaultChecked />
                <Label htmlFor="push" className="font-normal">
                  Push
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="inapp" defaultChecked />
                <Label htmlFor="inapp" className="font-normal">
                  In-app
                </Label>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Frequency</Label>
            <RadioGroup defaultValue="realtime" className="col-span-3 flex">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="realtime" id="realtime" />
                <Label htmlFor="realtime" className="font-normal">
                  Real-time
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="daily" id="daily" />
                <Label htmlFor="daily" className="font-normal">
                  Daily
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="weekly" id="weekly" />
                <Label htmlFor="weekly" className="font-normal">
                  Weekly
                </Label>
              </div>
            </RadioGroup>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Smart Filter</Label>
            <div className="col-span-3 flex items-center space-x-2">
              <Switch id="ai-noise-reduction" defaultChecked />
              <Label htmlFor="ai-noise-reduction" className="font-normal">
                AI Noise Reduction
              </Label>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={isPending}>
            {isPending ? 'Setting...' : 'Set Alert'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
