'use client';

import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { WaitTimeCards } from '@/components/dashboard/wait-time-cards';
import { ResourceForecast } from '@/components/dashboard/resource-forecast';
import {
  historicalData,
  resources,
  waitTimes,
  complexDataSummary,
} from '@/lib/data';
import { HistoricalDataChart } from '@/components/dashboard/historical-data-chart';
import { AiInsights } from '@/components/dashboard/ai-insights';
import { BestTimeToVisit } from '@/components/dashboard/best-time-to-visit';
import { Button } from '@/components/ui/button';
import { Bell, MessageSquare } from 'lucide-react';
import { SmartAlertsDialog } from '@/components/dashboard/smart-alerts-dialog';
import { PatientFeedbackDialog } from '@/components/dashboard/patient-feedback-dialog';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function HomePageContent() {
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang') || 'en';
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <WaitTimeCards initialWaitTimes={waitTimes} />
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Hospital Trends</CardTitle>
              <CardDescription>
                Average waiting times and peak hours analysis.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <HistoricalDataChart initialData={historicalData} />
            </CardContent>
          </Card>
          <div className="grid gap-4">
            <ResourceForecast initialResources={resources} />
            <AiInsights
              dataSummary={complexDataSummary}
              initialLang={lang}
            />
          </div>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            <BestTimeToVisit />
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
                <CardDescription>
                  Engage with AI-powered tools and provide feedback.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Button variant="outline" className="w-full justify-start" onClick={() => setIsAlertsOpen(true)}>
                  <Bell className="mr-2" /> Set Smart Alerts
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setIsFeedbackOpen(true)}>
                  <MessageSquare className="mr-2" /> Provide Feedback
                </Button>
              </CardContent>
            </Card>
        </div>
      </main>
      <SmartAlertsDialog isOpen={isAlertsOpen} onOpenChange={setIsAlertsOpen} />
      <PatientFeedbackDialog isOpen={isFeedbackOpen} onOpenChange={setIsFeedbackOpen} />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
