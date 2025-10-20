import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Pill, Plus } from 'lucide-react';

const actions = [
  {
    href: '/symptom-analyzer',
    label: 'Analyze Symptoms',
    icon: BrainCircuit,
    description: "Feeling unwell? Let's check it out.",
  },
  {
    href: '/medicine-reminder',
    label: 'Add Reminder',
    icon: Pill,
    description: 'Never miss a dose again.',
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Your health tools, just a click away.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        {actions.map((action) => (
          <Link href={action.href} key={action.label} passHref>
            <div className="group flex h-full flex-col justify-between rounded-lg border p-4 transition-all hover:border-primary hover:shadow-md">
              <div>
                <action.icon className="mb-2 h-8 w-8 text-primary" />
                <h3 className="font-semibold">{action.label}</h3>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-fit justify-start p-0 text-primary hover:text-primary">
                Go
              </Button>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
