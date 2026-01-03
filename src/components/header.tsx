'use client';

import { Logo } from '@/components/icons';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Siren } from 'lucide-react';
import { useState } from 'react';
import { triggerEmergencyAlert } from '@/app/actions';

export function Header() {
  const [emergencyMessage, setEmergencyMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleEmergencyAlert = async () => {
    if (!emergencyMessage.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Emergency message cannot be empty.',
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await triggerEmergencyAlert({ message: emergencyMessage });
      if (result.success) {
        toast({
          title: 'Success',
          description: 'Emergency alert sent successfully.',
        });
        setEmergencyMessage('');
        setIsDialogOpen(false);
      } else {
        throw new Error(result.details || 'Failed to send alert.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <nav className="flex w-full flex-row items-center justify-between gap-6 text-lg font-medium md:gap-5 md:text-sm">
        <div className="flex items-center gap-2 font-semibold">
          <Logo className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl">HealthQueue AI</span>
        </div>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <Siren className="mr-2 h-4 w-4" />
                Emergency
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Send Emergency Alert</DialogTitle>
                <DialogDescription>
                  Type your emergency message below. This will be sent to all
                  hospital administrators immediately.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="message" className="text-right">
                    Message
                  </Label>
                  <Input
                    id="message"
                    value={emergencyMessage}
                    onChange={(e) => setEmergencyMessage(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g., Critical shortage of O- blood"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="submit"
                  variant="destructive"
                  onClick={handleEmergencyAlert}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Alert'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </nav>
    </header>
  );
}
